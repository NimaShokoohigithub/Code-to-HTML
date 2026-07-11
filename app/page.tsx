"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Download, Code, FileCode, FileDown, Eye, X, Clipboard, ChevronDown } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function HtmlConverterPage() {
  const [htmlCode, setHtmlCode] = useState("")
  const [showPreview, setShowPreview] = useState(false)
  const [showScrollHelper, setShowScrollHelper] = useState(false)
  const { toast } = useToast()
  const ctaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const savedCode = localStorage.getItem("htmlCode")
    if (savedCode) {
      setHtmlCode(savedCode)
    }
  }, [])

  useEffect(() => {
    if (htmlCode) {
      localStorage.setItem("htmlCode", htmlCode)
    }
  }, [htmlCode])

  const handlePasteFromClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText()
      if (text) {
        setHtmlCode(text)
        setShowScrollHelper(true)
        toast({
          title: "موفق",
          description: "کد از کلیپبورد کپی شد",
          duration: 3000,
        })
      } else {
        toast({
          title: "هشدار",
          description: "کلیپبورد خالی است",
          duration: 4000,
          variant: "warning",
        })
      }
    } catch (err) {
      toast({
        title: "خطا",
        description: "دسترسی به کلیپبورد امکان‌پذیر نیست. لطفاً دسترسی را در تنظیمات مرورگر فعال کنید",
        duration: 5000,
        variant: "destructive",
      })
    }
  }

  const handleDownload = () => {
    if (!htmlCode.trim()) {
      toast({
        title: "خطا",
        description: "لطفاً ابتدا کد HTML را وارد کنید",
        duration: 4000,
        variant: "destructive",
      })
      return
    }

    const hasHtmlTag = htmlCode.toLowerCase().includes("<html")
    if (!hasHtmlTag) {
      toast({
        title: "هشدار",
        description: "کد شما ممکن است ناقص باشد. آیا تگ <html> را فراموش کرده‌اید؟",
        duration: 5000,
        variant: "warning",
      })
    }

    try {
      const blob = new Blob([htmlCode], { type: "text/html;charset=utf-8" })
      const url = URL.createObjectURL(blob)

      const link = document.createElement("a")
      link.href = url
      link.download = `output-${Date.now()}.html`
      document.body.appendChild(link)
      link.click()

      document.body.removeChild(link)
      URL.revokeObjectURL(url)

      localStorage.removeItem("htmlCode")

      toast({
        title: "موفق",
        description: "فایل HTML با موفقیت دانلود شد",
        duration: 3000,
      })
    } catch (err) {
      toast({
        title: "خطا",
        description: "خطا در دانلود فایل. لطفاً دوباره تلاش کنید",
        duration: 5000,
        variant: "destructive",
      })
    }
  }

  const handleDownloadPdf = () => {
    if (!htmlCode.trim()) {
      toast({
        title: "خطا",
        description: "لطفاً ابتدا کد HTML را وارد کنید",
        duration: 4000,
        variant: "destructive",
      })
      return
    }

    const printWindow = window.open("", "_blank")

    if (!printWindow) {
      toast({
        title: "خطا",
        description: "پنجره خروجی باز نشد. لطفاً اجازه باز شدن پنجره‌های جدید را فعال کنید",
        duration: 5000,
        variant: "destructive",
      })
      return
    }

    printWindow.document.open()
    printWindow.document.write(htmlCode)
    printWindow.document.close()

    const openPrintDialog = () => {
      printWindow.focus()
      printWindow.print()
    }

    if (printWindow.document.readyState === "complete") {
      window.setTimeout(openPrintDialog, 300)
    } else {
      printWindow.addEventListener("load", () => window.setTimeout(openPrintDialog, 300), { once: true })
    }

    toast({
      title: "خروجی PDF آماده است",
      description: "در پنجره چاپ، گزینه «ذخیره به‌صورت PDF» را انتخاب کنید",
      duration: 5000,
    })
  }

  const handlePreview = () => {
    if (!htmlCode.trim()) {
      toast({
        title: "خطا",
        description: "لطفاً ابتدا کد HTML را وارد کنید",
        duration: 4000,
        variant: "destructive",
      })
      return
    }

    setShowPreview(true)
    toast({
      title: "پیش‌نمایش",
      description: "پیش‌نمایش کد شما آماده است",
      duration: 3000,
    })
  }

  const handleClear = () => {
    if (!htmlCode.trim()) {
      toast({
        title: "هشدار",
        description: "محتوایی برای پاک کردن وجود ندارد",
        duration: 4000,
        variant: "warning",
      })
      return
    }

    setHtmlCode("")
    setShowPreview(false)
    localStorage.removeItem("htmlCode")
    toast({
      title: "پاک شد",
      description: "محتوا با موفقیت پاک شد",
      duration: 3000,
    })
  }

  const handleScrollToCTA = () => {
    ctaRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
    setTimeout(() => setShowScrollHelper(false), 500)
  }

  return (
    <div
      className="min-h-screen bg-white p-4 md:p-8"
      dir="rtl"
      style={{
        overscrollBehavior: "none",
        touchAction: "pan-y pinch-zoom",
      }}
    >
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-4 py-8">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 rounded-full bg-black flex items-center justify-center shadow-[0_8px_30px_rgba(0,0,0,0.12)]">
              <FileCode className="w-8 h-8 text-white" strokeWidth={2} />
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-black tracking-tight">تبدیل کد به HTML</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            کد HTML/CSS خود را وارد کنید و فایل HTML دریافت کنید
          </p>
        </div>

        <Card className="shadow-[0_8px_30px_rgba(0,0,0,0.12)] border-2 border-gray-200 overflow-hidden bg-white">
          <CardHeader className="bg-gray-50 border-b-2 border-gray-200">
            <CardTitle className="flex items-center gap-3 text-black text-2xl font-bold">
              <div className="w-10 h-10 rounded-lg bg-black flex items-center justify-center">
                <Code className="w-5 h-5 text-white" strokeWidth={2} />
              </div>
              کد HTML/CSS
            </CardTitle>
            <CardDescription className="text-base text-gray-600 mt-2">
              کد کامل HTML و CSS خود را در کادر زیر قرار دهید
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 pt-6">
            <div className="flex justify-end">
              <Button
                onClick={handlePasteFromClipboard}
                variant="outline"
                size="sm"
                className="gap-2 bg-white hover:bg-black hover:text-white border-2 border-black text-black transition-all duration-200 rounded-full px-6 h-11 font-medium shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.12)]"
              >
                <Clipboard className="w-4 h-4" strokeWidth={2} />
                چسباندن از کلیپبورد
              </Button>
            </div>

            <Textarea
              value={htmlCode}
              onChange={(e) => setHtmlCode(e.target.value)}
              placeholder="<!DOCTYPE html>
<html>
<head>
  <title>عنوان صفحه</title>
  <style>
    /* استایل‌های CSS */
  </style>
</head>
<body>
  <!-- محتوای HTML -->
</body>
</html>"
              className="min-h-[400px] font-mono text-sm placeholder:text-gray-400 border-2 border-gray-300 focus-visible:border-black focus-visible:ring-4 focus-visible:ring-black/10 rounded-2xl transition-all shadow-[0_2px_8px_rgba(0,0,0,0.04)] bg-white"
              dir="ltr"
              style={{
                fontSize: "16px",
              }}
            />

            <div className="text-sm text-gray-600 bg-gray-100 px-4 py-3 rounded-xl inline-flex items-center gap-2 border-2 border-gray-200">
              <span>تعداد کاراکترها:</span>
              <span className="font-bold text-black text-base">{htmlCode.length.toLocaleString("fa-IR")}</span>
            </div>

            {showScrollHelper && (
              <div className="flex items-center justify-center animate-in fade-in slide-in-from-top-2 duration-300">
                <Button
                  onClick={handleScrollToCTA}
                  variant="outline"
                  className="gap-2 bg-black text-white border-2 border-black hover:bg-gray-900 shadow-[0_8px_30px_rgba(0,0,0,0.12)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.16)] transition-all duration-200 rounded-full px-6 h-12 font-medium"
                >
                  <Download className="w-4 h-4" strokeWidth={2} />
                  رفتن به دکمه دانلود
                  <ChevronDown className="w-4 h-4 animate-bounce" strokeWidth={2} />
                </Button>
              </div>
            )}

            <div ref={ctaRef} className="space-y-4 pt-2">
              <div className="grid gap-4 sm:grid-cols-2">
                <Button
                  onClick={handleDownload}
                  className="w-full gap-3 bg-black text-white hover:bg-gray-900 h-14 text-lg font-bold shadow-[0_8px_30px_rgba(0,0,0,0.12)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.16)] transition-all duration-200 rounded-full"
                >
                  <Download className="w-5 h-5" strokeWidth={2.5} />
                  دانلود فایل HTML
                </Button>

                <Button
                  onClick={handleDownloadPdf}
                  variant="outline"
                  className="w-full gap-3 bg-white text-black hover:bg-black hover:text-white h-14 text-lg font-bold border-2 border-black shadow-[0_8px_30px_rgba(0,0,0,0.12)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.16)] transition-all duration-200 rounded-full"
                >
                  <FileDown className="w-5 h-5" strokeWidth={2.5} />
                  خروجی PDF
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Button
                  onClick={handlePreview}
                  variant="outline"
                  className="gap-2 bg-white h-12 border-2 border-black text-black hover:bg-black hover:text-white transition-all duration-200 rounded-full font-semibold shadow-[0_4px_12px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.12)]"
                >
                  <Eye className="w-4 h-4" strokeWidth={2} />
                  پیش‌نمایش
                </Button>

                <Button
                  onClick={handleClear}
                  variant="outline"
                  className="gap-2 h-12 border-2 border-gray-300 text-gray-700 hover:bg-black hover:text-white hover:border-black transition-all duration-200 rounded-full bg-white font-semibold shadow-[0_4px_12px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.12)]"
                >
                  <X className="w-4 h-4" strokeWidth={2} />
                  پاک کردن
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {showPreview && htmlCode.trim() && (
          <Card className="shadow-[0_8px_30px_rgba(0,0,0,0.12)] border-2 border-gray-200 animate-in fade-in slide-in-from-bottom-4 duration-500 bg-white">
            <CardHeader className="flex flex-row items-center justify-between bg-gray-50 border-b-2 border-gray-200">
              <CardTitle className="flex items-center gap-3 text-black text-2xl font-bold">
                <div className="w-10 h-10 rounded-lg bg-black flex items-center justify-center">
                  <Eye className="w-5 h-5 text-white" strokeWidth={2} />
                </div>
                پیش‌نمایش
              </CardTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowPreview(false)}
                className="h-10 w-10 rounded-full hover:bg-gray-200 transition-colors"
              >
                <X className="w-5 h-5" strokeWidth={2} />
              </Button>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="border-2 border-gray-300 rounded-2xl overflow-hidden bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                <iframe
                  srcDoc={htmlCode}
                  className="w-full h-[500px]"
                  title="HTML Preview"
                  sandbox="allow-scripts allow-same-origin"
                />
              </div>
            </CardContent>
          </Card>
        )}

        <Card className="border-2 border-gray-200 shadow-[0_8px_30px_rgba(0,0,0,0.12)] overflow-hidden bg-white">
          <CardHeader className="bg-gray-50 border-b-2 border-gray-200">
            <CardTitle className="text-black font-bold text-3xl">راهنما</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 pt-6 text-base text-gray-800">
            <div className="flex items-start gap-4">
              <span className="font-bold text-white text-lg flex-shrink-0 w-10 h-10 rounded-full bg-black flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.12)]">
                ۱
              </span>
              <p className="leading-relaxed pt-1">کد HTML/CSS خود را در کادر بالا وارد کنید یا از کلیپبورد بچسبانید</p>
            </div>
            <div className="flex items-start gap-4">
              <span className="font-bold text-white text-lg flex-shrink-0 w-10 h-10 rounded-full bg-black flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.12)]">
                ۲
              </span>
              <p className="leading-relaxed pt-1">روی دکمه "دانلود فایل HTML" کلیک کنید</p>
            </div>
            <div className="flex items-start gap-4">
              <span className="font-bold text-white text-lg flex-shrink-0 w-10 h-10 rounded-full bg-black flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.12)]">
                ۳
              </span>
              <p className="leading-relaxed pt-1">فایل HTML به صورت خودکار دانلود می‌شود</p>
            </div>
            <div className="flex items-start gap-4">
              <span className="font-bold text-white text-lg flex-shrink-0 w-10 h-10 rounded-full bg-black flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.12)]">
                ۴
              </span>
              <p className="leading-relaxed pt-1">می‌توانید قبل از دانلود، پیش‌نمایش ببینید</p>
            </div>
            <div className="mt-6 p-5 bg-gray-100 rounded-2xl border-2 border-gray-200">
              <p className="font-bold text-black leading-relaxed">نکته: کد شما به صورت خودکار ذخیره می‌شود</p>
            </div>
          </CardContent>
        </Card>

        <div className="text-center space-y-3 pb-8">
          <p className="text-sm text-gray-600 leading-relaxed">
            این برنامه روی تمام دستگاه‌ها (موبایل، تبلت، کامپیوتر) کار می‌کند
          </p>
          <p className="text-sm font-medium text-gray-500">ساخته شده برای داریس - NS Team</p>
        </div>
      </div>

      {showScrollHelper && (
        <button
          onClick={handleScrollToCTA}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-14 h-14 rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.12)] flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 animate-in fade-in slide-in-from-bottom-4 bg-black hover:shadow-[0_12px_40px_rgba(0,0,0,0.16)]"
          aria-label="رفتن به دکمه دانلود"
        >
          <ChevronDown className="w-6 h-6 text-white animate-bounce" strokeWidth={2.5} />
        </button>
      )}
    </div>
  )
}
