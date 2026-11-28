function Text_als_Bild (text: string, x: number, y: number) {
    matrix.comment("mehrere Zeichen in Bild 5x8 schreiben und anzeigen")
    matrix.imageArrayCharset(text)
    matrix.writeImageArray(matrix.matrix_Images(), x, y, 6)
}
function GitHub () {
    matrix.comment("calliope-net/matrix-hexpixel")
    matrix.comment("I²C Module: OLED 128x128")
    matrix.comment("I²C optional: RTC")
    matrix.comment("2 Erweiterungen")
    matrix.comment("calliope-pins/i2c")
    matrix.comment("calliope-pins/matrix")
}
input.onButtonEvent(Button.A, input.buttonEventClick(), function () {
    Uhr_zeichnen()
    matrix.displayMatrix()
})
function Zeichen_als_Bild (zeichen: string, x: number, y: number) {
    matrix.comment("1 Zeichen in Bild 5x8 schreiben und anzeigen")
    bild = matrix.asciiImage(zeichen.charCodeAt(0))
    matrix.writeImage(bild, x, y, matrix.eTransparent.t)
}
function Uhr_zeichnen () {
    matrix.comment("RTC Real Time Clock")
    if (i2c.rtc_connected()) {
        i2c.rtc_read()
        i2c.rtc_25led(i2c.rtc_e25led.Zeit)
        matrix.writeClock(24, 23, 24, i2c.rtc_get_int(i2c.rtc_Register(i2c.rtc_eRegister.Stunde)), i2c.rtc_get_int(i2c.rtc_Register(i2c.rtc_eRegister.Minute)))
    }
}
function HEX12_als_Bild (x: number, y: number) {
    bild2 = matrix.hexImage8x8("427F806251494946")
    matrix.writeImage(bild2, x, y, matrix.eTransparent.t, matrix.matrix_eFaktor(matrix.eFaktor.f4), matrix.matrix_eFaktor(matrix.eFaktor.f4))
}
function Pixel_Test () {
    Zeichen_als_Bild("8", 15, 65)
    Zeichen_als_Bild("9", 10, 60)
    Text_als_Bild("10", 15, 55)
    HEX12_als_Bild(40, 20)
}
let bild2: Image = null
let bild: Image = null
if (!(i2c.simulator())) {
    matrix.init(matrix.ePages.y128)
    matrix.writeTextCharset(0, 0, matrix.matrix_text("matrix-hexpixel"))
    matrix.writeTextCharset(15, 7, matrix.matrix_text("(128,128)"))
    Pixel_Test()
    matrix.displayMatrix()
}
