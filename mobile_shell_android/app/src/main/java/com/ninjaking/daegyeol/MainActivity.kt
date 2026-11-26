package com.ninjaking.daegyeol

import android.annotation.SuppressLint
import android.graphics.Color
import android.os.Bundle
import android.view.View
import android.webkit.WebChromeClient
import android.webkit.WebResourceError
import android.webkit.WebResourceRequest
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import android.widget.Toast
import androidx.activity.OnBackPressedCallback
import androidx.appcompat.app.AppCompatActivity

class MainActivity : AppCompatActivity() {

    private lateinit var webView: WebView
    private var lastBackPressedAt: Long = 0L
    private var initialLoaded: Boolean = false

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val root = FrameLayout(this).apply {
            setBackgroundColor(Color.parseColor("#141928"))
        }

        webView = WebView(this).apply {
            setBackgroundColor(Color.parseColor("#141928"))
            overScrollMode = View.OVER_SCROLL_NEVER
            isVerticalScrollBarEnabled = false
            isHorizontalScrollBarEnabled = false
        }

        val settings = webView.settings
        settings.javaScriptEnabled = true
        settings.domStorageEnabled = true
        settings.databaseEnabled = true
        settings.cacheMode = WebSettings.LOAD_NO_CACHE
        settings.mediaPlaybackRequiresUserGesture = false
        settings.useWideViewPort = true
        settings.loadWithOverviewMode = true
        settings.setSupportZoom(false)
        settings.builtInZoomControls = false
        settings.displayZoomControls = false
        settings.mixedContentMode = WebSettings.MIXED_CONTENT_COMPATIBILITY_MODE

        webView.webChromeClient = WebChromeClient()
        webView.webViewClient = object : WebViewClient() {
            override fun onPageFinished(view: WebView?, url: String?) {
                super.onPageFinished(view, url)
                initialLoaded = true
            }

            override fun onReceivedError(
                view: WebView?,
                request: WebResourceRequest?,
                error: WebResourceError?
            ) {
                if (request?.isForMainFrame == true) {
                    showOfflineScreen()
                }
            }
        }

        root.addView(
            webView,
            FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT,
                FrameLayout.LayoutParams.MATCH_PARENT
            )
        )
        setContentView(root)

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                val now = System.currentTimeMillis()
                if (now - lastBackPressedAt < 1800L) {
                    finish()
                } else {
                    lastBackPressedAt = now
                    Toast.makeText(
                        this@MainActivity,
                        "한 번 더 누르면 대결 닌자냥을 종료합니다.",
                        Toast.LENGTH_SHORT
                    ).show()
                }
            }
        })

        // 앱 실행 시 HTTP 캐시를 비워 항상 최신 원격 게임을 재설치 없이 즉시 반영
        webView.clearCache(true)
        loadLatestGame()
    }

    private fun loadLatestGame() {
        val url = "${BuildConfig.GAME_URL}?app=android&t=${System.currentTimeMillis()}"
        webView.loadUrl(url)
    }

    private fun showOfflineScreen() {
        val retryUrl = "${BuildConfig.GAME_URL}?app=android&t=${System.currentTimeMillis()}"
        val html = """
            <!DOCTYPE html>
            <html lang="ko">
            <head>
              <meta charset="UTF-8" />
              <meta name="viewport" content="width=device-width, initial-scale=1.0" />
              <style>
                body {
                  margin: 0; min-height: 100vh; background: #141928; color: #f8fafc;
                  font-family: sans-serif; display: flex; flex-direction: column;
                  align-items: center; justify-content: center; text-align: center; padding: 24px;
                }
                .card {
                  background: #232b42; border: 3px solid #facc15; border-radius: 18px;
                  padding: 24px 20px; max-width: 320px; width: 100%;
                }
                h2 { margin: 0 0 10px; color: #fde047; font-size: 20px; }
                p { margin: 0 0 18px; color: #cbd5e1; font-size: 14px; line-height: 1.5; }
                a {
                  display: inline-block; background: #22c55e; color: #fff; text-decoration: none;
                  font-weight: 900; padding: 12px 24px; border-radius: 12px; border: 2px solid #141722;
                }
              </style>
            </head>
            <body>
              <div class="card">
                <h2>🐾 연결이 지연되고 있어요</h2>
                <p>인터넷 연결을 확인하거나<br/>잠시 후 다시 시도해 주세요.</p>
                <a href="$retryUrl">🔄 다시 연결하기</a>
              </div>
            </body>
            </html>
        """.trimIndent()
        webView.loadDataWithBaseURL(null, html, "text/html", "UTF-8", null)
    }

    override fun onResume() {
        super.onResume()
        webView.onResume()
        if (initialLoaded) {
            webView.evaluateJavascript(
                "if (typeof checkLiveUpdate === 'function') { checkLiveUpdate(false); }",
                null
            )
        }
    }

    override fun onPause() {
        webView.onPause()
        super.onPause()
    }

    override fun onDestroy() {
        webView.destroy()
        super.onDestroy()
    }
}
