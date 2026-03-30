package com.bookquiz.app;

import android.content.Context;
import android.content.Intent;
import android.webkit.JavascriptInterface;
import android.widget.Toast;

/**
 * Interface between JavaScript and native Android functionality
 */
public class WebAppInterface {
    Context context;
    MainActivity mainActivity;

    public WebAppInterface(MainActivity activity) {
        this.context = activity;
        this.mainActivity = activity;
    }

    @JavascriptInterface
    public void showToast(String message) {
        Toast.makeText(context, message, Toast.LENGTH_SHORT).show();
    }

    @JavascriptInterface
    public void showLongToast(String message) {
        Toast.makeText(context, message, Toast.LENGTH_LONG).show();
    }

    @JavascriptInterface
    public void shareText(String text) {
        Intent shareIntent = new Intent(Intent.ACTION_SEND);
        shareIntent.setType("text/plain");
        shareIntent.putExtra(Intent.EXTRA_TEXT, text);
        context.startActivity(Intent.createChooser(shareIntent, "Share your quiz results"));
    }

    @JavascriptInterface
    public void shareWithTitle(String title, String text) {
        Intent shareIntent = new Intent(Intent.ACTION_SEND);
        shareIntent.setType("text/plain");
        shareIntent.putExtra(Intent.EXTRA_SUBJECT, title);
        shareIntent.putExtra(Intent.EXTRA_TEXT, text);
        context.startActivity(Intent.createChooser(shareIntent, title));
    }

    @JavascriptInterface
    public String getDeviceInfo() {
        return "Android " + android.os.Build.VERSION.RELEASE + 
               " | " + android.os.Build.MODEL;
    }

    @JavascriptInterface
    public void vibrate(int duration) {
        // Vibration functionality for feedback
        android.os.Vibrator vibrator = (android.os.Vibrator) context.getSystemService(Context.VIBRATOR_SERVICE);
        if (vibrator != null && vibrator.hasVibrator()) {
            vibrator.vibrate(duration);
        }
    }

    @JavascriptInterface
    public void requestNotificationPermission() {
        // Handle notification permission request
        // This would be implemented when adding push notifications
        mainActivity.showToast("Notification permission requested");
    }

    @JavascriptInterface
    public boolean isOnline() {
        android.net.ConnectivityManager cm = (android.net.ConnectivityManager) 
            context.getSystemService(Context.CONNECTIVITY_SERVICE);
        android.net.NetworkInfo netInfo = cm.getActiveNetworkInfo();
        return netInfo != null && netInfo.isConnectedOrConnecting();
    }

    @JavascriptInterface
    public void logEvent(String event, String data) {
        // Log events for analytics
        android.util.Log.d("BookQuiz", "Event: " + event + " | Data: " + data);
    }
}