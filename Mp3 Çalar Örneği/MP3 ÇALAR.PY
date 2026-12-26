from random import choice

class mp3Calar():
    def __init__(self, sarkiListesi=None):
        self.suanCalanSarkı = ""
        self.ses = 100
        self.sarkiListesi = sarkiListesi if sarkiListesi is not None else []
        self.durum = True

    def sarkıSec(self):
        sayac = 1
        for sarki in self.sarkiListesi:
            print("{}) {}".format(sayac, sarki))
            sayac += 1

        if len(self.sarkiListesi) == 0:
            print("Şarkı listesi boş!")
            return

        secilenSarki = int(input("Seçmek istediğiniz şarkının değerini giriniz: "))

        while secilenSarki < 1 or secilenSarki > len(self.sarkiListesi):
            secilenSarki = int(input("Seçmek istediğiniz şarkının DOĞRU değerini giriniz: "))

        self.suanCalanSarkı = self.sarkiListesi[secilenSarki - 1]

    def sesArttir(self):
        if self.ses < 100:
            self.ses = min(100, self.ses + 10)

    def sesAzalıt(self):
        if self.ses > 0:
            self.ses = max(0, self.ses - 10)

    def rastgeleSarkiAc(self):
        if len(self.sarkiListesi) == 0:
            print("Şarkı listesi boş!")
            return

        rssec = choice(self.sarkiListesi)
        self.suanCalanSarkı = rssec

    def sarkiEkle(self):
        sanatci = input("Sanatçıyı giriniz: ")
        sarki = input("Şarkıyı giriniz: ")
        self.sarkiListesi.append(sanatci + " " + sarki)

    def sarkıSil(self):
        if len(self.sarkiListesi) == 0:
            print("Şarkı listesi boş!")
            return

        sayac = 1
        for sarki in self.sarkiListesi:
            print("{}) {}".format(sayac, sarki))
            sayac += 1

        silinecekSarki = int(input("Silmek istediğiniz şarkının değerini giriniz: "))

        while silinecekSarki < 1 or silinecekSarki > len(self.sarkiListesi):
            silinecekSarki = int(input("Silmek istediğiniz şarkının DOĞRU değerini giriniz: "))

        self.sarkiListesi.pop(silinecekSarki - 1)

    def kapa(self):
        self.durum = False

    def menuGgöster(self):
        print("""
Şarkı Listesi: {}
Şu an Çalan Şarkı: {}
Ses Düzeyi: {}

1- Şarkı seç
2- Ses arttır
3- Ses azalt
4- Rastgele şarkı aç
5- Şarkı ekle
6- Şarkı sil
7- Kapa
""".format(self.sarkiListesi, self.suanCalanSarkı, self.ses))

    def secim(self):
        sec = int(input("Seçiminizi giriniz: "))

        while sec < 1 or sec > 7:
            sec = int(input("Seçtiğiniz değer yanlış, lütfen belirtilen aralıklarda değer seçiniz (1-7): "))

        return sec

    def calistir(self):
        self.menuGgöster()
        secim = self.secim()

        if secim == 1:
            self.sarkıSec()
        if secim == 2:
            self.sesArttir()
        if secim == 3:
            self.sesAzalıt()
        if secim == 4:
            self.rastgeleSarkiAc()
        if secim == 5:
            self.sarkiEkle()
        if secim == 6:
            self.sarkıSil()
        if secim == 7:
            self.kapa()


mp3Calar = mp3Calar()

while mp3Calar.durum:
    mp3Calar.calistir()

print("Program Sonlandı")
