/* Pure-JS ISO/IEC 18004 QR Code Generator (Versions 1-6, ECC Level L) for Public Website & Portals */
(() => {
  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return EXP[LOG[a] + LOG[b]];
  }

  function rsGeneratorPoly(ecCount) {
    let poly = [1];
    for (let i = 0; i < ecCount; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsRemainder(data, ecCount) {
    const gen = rsGeneratorPoly(ecCount);
    const res = new Uint8Array(data.length + ecCount);
    res.set(data, 0);
    for (let i = 0; i < data.length; i++) {
      const coef = res[i];
      if (coef !== 0) {
        for (let j = 0; j < gen.length; j++) {
          res[i + j] ^= gfMul(gen[j], coef);
        }
      }
    }
    return res.slice(data.length);
  }

  const VER_SPECS_L = {
    1: { size: 21, cap: 17, total: 26, ec: 7, blocks: 1, align: [] },
    2: { size: 25, cap: 32, total: 44, ec: 10, blocks: 1, align: [6, 18] },
    3: { size: 29, cap: 53, total: 70, ec: 15, blocks: 1, align: [6, 22] },
    4: { size: 33, cap: 78, total: 100, ec: 20, blocks: 1, align: [6, 26] },
    5: { size: 37, cap: 106, total: 134, ec: 26, blocks: 1, align: [6, 30] },
    6: { size: 41, cap: 134, total: 172, ec: 18, blocks: 2, align: [6, 34] }
  };

  function encodeBytes(str) {
    if (typeof TextEncoder !== 'undefined') return Array.from(new TextEncoder().encode(str));
    const out = [];
    for (let i = 0; i < str.length; i++) out.push(str.charCodeAt(i) & 0xff);
    return out;
  }

  function chooseVersion(byteLen) {
    for (let v = 1; v <= 6; v++) {
      if (byteLen <= VER_SPECS_L[v].cap) return v;
    }
    return 6;
  }

  function buildCodewords(bytes, spec) {
    const dataCap = spec.total - spec.ec * spec.blocks;
    const maxPayload = Math.min(bytes.length, spec.cap);
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };
    pushBits(0b0100, 4);
    pushBits(maxPayload, 8);
    for (let i = 0; i < maxPayload; i++) pushBits(bytes[i], 8);
    const rem = dataCap * 8 - bits.length;
    for (let i = 0; i < Math.min(4, Math.max(0, rem)); i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    const data = [];
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      data.push(b);
    }
    let padToggle = 0;
    while (data.length < dataCap) {
      data.push(padToggle % 2 === 0 ? 0xec : 0x11);
      padToggle++;
    }

    const blockSize = Math.floor(dataCap / spec.blocks);
    const dataBlocks = [];
    const ecBlocks = [];
    for (let b = 0; b < spec.blocks; b++) {
      const slice = new Uint8Array(data.slice(b * blockSize, (b + 1) * blockSize));
      dataBlocks.push(slice);
      ecBlocks.push(rsRemainder(slice, spec.ec));
    }

    const finalBytes = [];
    for (let i = 0; i < blockSize; i++) {
      for (let b = 0; b < spec.blocks; b++) finalBytes.push(dataBlocks[b][i]);
    }
    for (let i = 0; i < spec.ec; i++) {
      for (let b = 0; b < spec.blocks; b++) finalBytes.push(ecBlocks[b][i]);
    }
    return finalBytes;
  }

  function formatBitsForMask(maskId) {
    const data = (0b01 << 3) | (maskId & 7);
    let rem = data << 10;
    const poly = 0b10100110111;
    for (let i = 14; i >= 10; i--) {
      if ((rem >> i) & 1) rem ^= poly << (i - 10);
    }
    return ((data << 10) | rem) ^ 0b101010000010010;
  }

  function createMatrix(spec) {
    const n = spec.size;
    const grid = Array.from({ length: n }, () => new Int8Array(n).fill(-1));
    const reserved = Array.from({ length: n }, () => new Uint8Array(n));

    const setFixed = (r, c, val) => {
      if (r < 0 || r >= n || c < 0 || c >= n) return;
      grid[r][c] = val ? 1 : 0;
      reserved[r][c] = 1;
    };

    const placeFinder = (top, left) => {
      for (let r = -1; r <= 7; r++) {
        for (let c = -1; c <= 7; c++) {
          const rr = top + r, cc = left + c;
          if (rr < 0 || rr >= n || cc < 0 || cc >= n) continue;
          const inBorder = r === 0 || r === 6 || c === 0 || c === 6;
          const inCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          const inside = r >= 0 && r <= 6 && c >= 0 && c <= 6;
          setFixed(rr, cc, inside && (inBorder || inCenter) ? 1 : 0);
        }
      }
    };

    placeFinder(0, 0);
    placeFinder(0, n - 7);
    placeFinder(n - 7, 0);

    for (let i = 8; i < n - 8; i++) {
      const v = i % 2 === 0 ? 1 : 0;
      if (!reserved[6][i]) setFixed(6, i, v);
      if (!reserved[i][6]) setFixed(i, 6, v);
    }

    const pos = spec.align;
    for (const r of pos) {
      for (const c of pos) {
        if ((r === 6 && c === 6) || (r === 6 && c === n - 7) || (r === n - 7 && c === 6)) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dark = Math.max(Math.abs(dr), Math.abs(dc)) === 2 || (dr === 0 && dc === 0);
            setFixed(r + dr, c + dc, dark ? 1 : 0);
          }
        }
      }
    }

    setFixed(n - 8, 8, 1);
    for (let i = 0; i < 9; i++) {
      if (!reserved[8][i]) reserved[8][i] = 1;
      if (!reserved[i][8]) reserved[i][8] = 1;
    }
    for (let i = 0; i < 8; i++) {
      reserved[8][n - 1 - i] = 1;
      if (i < 7) reserved[n - 1 - i][8] = 1;
    }

    return { n, grid, reserved };
  }

  function applyMaskAndFormat(base, codewords, maskId) {
    const n = base.n;
    const grid = base.grid.map(row => Int8Array.from(row));
    const reserved = base.reserved;

    let bitIdx = 0;
    const totalBits = codewords.length * 8;
    const maskFn = (r, c) => {
      switch (maskId) {
        case 0: return (r + c) % 2 === 0;
        case 1: return r % 2 === 0;
        case 2: return c % 3 === 0;
        case 3: return (r + c) % 3 === 0;
        case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
        case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
        case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
        default: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
      }
    };

    let up = true;
    for (let col = n - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      for (let step = 0; step < n; step++) {
        const r = up ? n - 1 - step : step;
        for (let dc = 0; dc < 2; dc++) {
          const c = col - dc;
          if (reserved[r][c]) continue;
          let bit = 0;
          if (bitIdx < totalBits) {
            const byte = codewords[bitIdx >> 3];
            bit = (byte >> (7 - (bitIdx & 7))) & 1;
            bitIdx++;
          }
          grid[r][c] = maskFn(r, c) ? (bit ^ 1) : bit;
        }
      }
      up = !up;
    }

    const fmt = formatBitsForMask(maskId);
    const fbit = i => (fmt >> i) & 1;
    for (let i = 0; i <= 5; i++) grid[8][i] = fbit(14 - i);
    grid[8][7] = fbit(8);
    grid[8][8] = fbit(7);
    grid[7][8] = fbit(6);
    for (let i = 0; i <= 5; i++) grid[5 - i][8] = fbit(i);

    for (let i = 0; i <= 7; i++) grid[8][n - 1 - i] = fbit(i);
    for (let i = 0; i <= 6; i++) grid[n - 1 - i][8] = fbit(14 - i);

    return grid;
  }

  function penaltyScore(grid) {
    const n = grid.length;
    let score = 0;
    for (let r = 0; r < n; r++) {
      let runLen = 1;
      for (let c = 1; c < n; c++) {
        if (grid[r][c] === grid[r][c - 1]) runLen++;
        else {
          if (runLen >= 5) score += 3 + (runLen - 5);
          runLen = 1;
        }
      }
      if (runLen >= 5) score += 3 + (runLen - 5);
    }
    for (let c = 0; c < n; c++) {
      let runLen = 1;
      for (let r = 1; r < n; r++) {
        if (grid[r][c] === grid[r - 1][c]) runLen++;
        else {
          if (runLen >= 5) score += 3 + (runLen - 5);
          runLen = 1;
        }
      }
      if (runLen >= 5) score += 3 + (runLen - 5);
    }
    for (let r = 0; r < n - 1; r++) {
      for (let c = 0; c < n - 1; c++) {
        const v = grid[r][c];
        if (v === grid[r][c + 1] && v === grid[r + 1][c] && v === grid[r + 1][c + 1]) score += 3;
      }
    }
    return score;
  }

  function generateQrMatrix(text) {
    const bytes = encodeBytes(String(text || 'https://rehandominatorsmahuawan.github.io/'));
    const ver = chooseVersion(bytes.length);
    const spec = VER_SPECS_L[ver];
    const codewords = buildCodewords(bytes, spec);
    const base = createMatrix(spec);

    let bestGrid = null;
    let bestScore = Infinity;
    for (let maskId = 0; maskId < 8; maskId++) {
      const candidate = applyMaskAndFormat(base, codewords, maskId);
      const sc = penaltyScore(candidate);
      if (sc < bestScore) {
        bestScore = sc;
        bestGrid = candidate;
      }
    }
    return bestGrid;
  }

  function drawQrOnCanvas(ctx, text, x, y, sizePx, options = {}) {
    const matrix = generateQrMatrix(text);
    const n = matrix.length;
    const quiet = options.quietModules ?? 2;
    const totalMods = n + quiet * 2;
    const mod = sizePx / totalMods;
    const fg = options.fg || '#0F172A';
    const bg = options.bg || '#FFFFFF';

    ctx.save();
    ctx.fillStyle = bg;
    ctx.fillRect(x, y, sizePx, sizePx);
    ctx.fillStyle = fg;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (matrix[r][c] === 1) {
          const px = x + (c + quiet) * mod;
          const py = y + (r + quiet) * mod;
          ctx.fillRect(px, py, Math.ceil(mod * 1.02), Math.ceil(mod * 1.02));
        }
      }
    }
    ctx.restore();
  }

  function renderQrSvg(text, sizePx = 112, options = {}) {
    const matrix = generateQrMatrix(text);
    const n = matrix.length;
    const quiet = options.quietModules ?? 2;
    const total = n + quiet * 2;
    const fg = options.fg || '#0F172A';
    const bg = options.bg || '#FFFFFF';
    let paths = '';
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (matrix[r][c] === 1) {
          paths += `M${c + quiet},${r + quiet}h1v1h-1z`;
        }
      }
    }
    return `<svg viewBox="0 0 ${total} ${total}" width="${sizePx}" height="${sizePx}" shape-rendering="crispEdges" role="img" aria-label="Profile QR Code"><rect width="${total}" height="${total}" fill="${bg}"/><path d="${paths}" fill="${fg}"/></svg>`;
  }

  window.rdmQr = { generateQrMatrix, drawQrOnCanvas, renderQrSvg };
})();
