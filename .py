BASİT HESAP MAKİNESİ UYGULAMASI
import tkinter as tk
import ast
import operator
import math

# -------------------------------
# ANA PENCERE
# -------------------------------

pencere = tk.Tk()
pencere.title("Green Calculator")
pencere.geometry("360x650")
pencere.configure(bg="#172B25")
pencere.resizable(False, False)

# Renkler
ARKA_PLAN = "#172B25"
EKRAN_RENGI = "#243B32"
RAKAM_RENGI = "#315747"
ISLEM_RENGI = "#C18B4A"
ESITTIR_RENGI = "#6FAF82"
YAZI_RENGI = "#FFFFFF"
HOVER_RENGI = "#527B65"

# -------------------------------
# SONUÇ EKRANI
# -------------------------------

ekran = tk.Entry(
    pencere,
    font=("Segoe UI", 28, "bold"),
    bg=EKRAN_RENGI,
    fg=YAZI_RENGI,
    bd=0,
    justify="right",
    insertbackground="white"
)

ekran.pack(
    padx=20,
    pady=30,
    ipady=20,
    fill="x"
)

# -------------------------------
# GÜVENLİ MATEMATİK HESAPLAMA
# -------------------------------

islemler = {
    ast.Add: operator.add,
    ast.Sub: operator.sub,
    ast.Mult: operator.mul,
    ast.Div: operator.truediv
}

def hesapla_dugum(dugum):

    if isinstance(dugum, ast.Constant):
        if type(dugum.value) in (int, float):
            return dugum.value
        raise ValueError("Geçersiz sayı")

    if isinstance(dugum, ast.BinOp):
        islem = islemler.get(type(dugum.op))

        if islem is None:
            raise ValueError("Geçersiz işlem")

        return islem(
            hesapla_dugum(dugum.left),
            hesapla_dugum(dugum.right)
        )

    if isinstance(dugum, ast.UnaryOp):
        sayi = hesapla_dugum(dugum.operand)

        if isinstance(dugum.op, ast.USub):
            return -sayi

        if isinstance(dugum.op, ast.UAdd):
            return sayi

    raise ValueError("Geçersiz ifade")


def matematik_hesapla(ifade):

    agac = ast.parse(ifade, mode="eval")
    sonuc = hesapla_dugum(agac.body)

    if not math.isfinite(sonuc):
        raise ValueError("Geçersiz sonuç")

    return sonuc


# -------------------------------
# BUTON FONKSİYONLARI
# -------------------------------

def buton_tikla(deger):

    mevcut = ekran.get()

    if deger == "C":
        ekran.delete(0, tk.END)

    elif deger == "⌫":
        ekran.delete(0, tk.END)
        ekran.insert(0, mevcut[:-1])

    elif deger == "+/-":
        try:
            sayi = float(mevcut.replace(",", "."))
            sonuc = -sayi
            ekran.delete(0, tk.END)
            ekran.insert(0, str(sonuc))
        except ValueError:
            pass

    elif deger == "%":
        try:
            sayi = float(mevcut.replace(",", "."))
            sonuc = sayi / 100
            ekran.delete(0, tk.END)
            ekran.insert(0, str(sonuc))
        except ValueError:
            pass

    elif deger == "√":
        try:
            sayi = float(mevcut.replace(",", "."))

            if sayi < 0:
                raise ValueError

            sonuc = math.sqrt(sayi)

            ekran.delete(0, tk.END)
            ekran.insert(0, str(sonuc))

        except (ValueError, OverflowError):
            ekran.delete(0, tk.END)
            ekran.insert(0, "Hata")

    elif deger == "=":
        try:
            ifade = mevcut.replace(",", ".")
            sonuc = matematik_hesapla(ifade)

            ekran.delete(0, tk.END)
            ekran.insert(0, str(sonuc))

        except ZeroDivisionError:
            ekran.delete(0, tk.END)
            ekran.insert(0, "Sıfıra bölünemez")

        except (ValueError, SyntaxError, TypeError):
            ekran.delete(0, tk.END)
            ekran.insert(0, "Hatalı işlem")

    else:
        if mevcut in ("Hata", "Hatalı işlem", "Sıfıra bölünemez"):
            ekran.delete(0, tk.END)

        if deger == ",":
            deger = "."

        if deger == "÷":
            deger = "/"

        elif deger == "×":
            deger = "*"

        elif deger == "−":
            deger = "-"

        ekran.insert(tk.END, deger)


# -------------------------------
# BUTON ALANI
# -------------------------------

butonlar = tk.Frame(
    pencere,
    bg=ARKA_PLAN
)

butonlar.pack(padx=10, pady=10)

butonlar_listesi = [
    ["C", "⌫", "%", "÷"],
    ["7", "8", "9", "×"],
    ["4", "5", "6", "−"],
    ["1", "2", "3", "+"],
    ["√", "0", ",", "="]
]


def buton_renk(deger):

    if deger == "=":
        return ESITTIR_RENGI

    if deger in ["C", "⌫", "%", "÷", "×", "−", "+", "√"]:
        return ISLEM_RENGI

    return RAKAM_RENGI


# -------------------------------
# BUTONLARI OLUŞTUR
# -------------------------------

for satir in range(5):

    for sutun in range(4):

        deger = butonlar_listesi[satir][sutun]

        renk = buton_renk(deger)

        btn = tk.Button(
            butonlar,
            text=deger,
            font=("Segoe UI", 18, "bold"),
            width=5,
            height=2,
            bg=renk,
            fg=YAZI_RENGI,
            bd=0,
            activebackground=HOVER_RENGI,
            activeforeground=YAZI_RENGI,
            cursor="hand2",
            command=lambda d=deger: buton_tikla(d)
        )

        btn.grid(
            row=satir,
            column=sutun,
            padx=5,
            pady=5
        )

        # Fare üzerine gelince renk değişsin

        btn.bind(
            "<Enter>",
            lambda event, b=btn: b.config(bg=HOVER_RENGI)
        )

        btn.bind(
            "<Leave>",
            lambda event, b=btn, r=renk: b.config(bg=r)
        )


# -------------------------------
# KLAVYE DESTEĞİ
# -------------------------------

def klavye_kontrol(event):

    tus = event.keysym
    karakter = event.char

    if tus in ("Return", "KP_Enter"):
        buton_tikla("=")
        return "break"

    elif tus == "BackSpace":
        buton_tikla("⌫")
        return "break"

    elif tus == "Escape":
        buton_tikla("C")
        return "break"

    elif karakter in "0123456789":
        buton_tikla(karakter)
        return "break"

    elif karakter in "+-*/":
        buton_tikla(karakter)
        return "break"

    elif karakter in ",.":
        buton_tikla(",")
        return "break"

    elif karakter == "%":
        buton_tikla("%")
        return "break"


pencere.bind_all("<Key>", klavye_kontrol)

# -------------------------------
# UYGULAMAYI ÇALIŞTIR
# -------------------------------

pencere.mainloop()
