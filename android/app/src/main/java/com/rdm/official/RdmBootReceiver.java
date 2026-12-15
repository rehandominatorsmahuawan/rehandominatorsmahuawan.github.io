package com.rdm.official;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

public class RdmBootReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        if (context == null) return;
        RdmNotificationHelper.ensureChannel(context);
        RdmNotificationHelper.scheduleBackgroundSync(context);
    }
}
