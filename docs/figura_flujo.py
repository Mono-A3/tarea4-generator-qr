import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, FancyArrowPatch

NAVY = "#1F3864"
BLUE = "#2E75B6"
ORANGE = "#C55A11"
GRAY = "#595959"
LIGHT = "#F2F5FA"

fig, ax = plt.subplots(figsize=(6.4, 3.3), dpi=300)
ax.set_xlim(0, 100)
ax.set_ylim(0, 100)
ax.axis("off")

def box(x, y, w, h, text, color, text_color="white", size=7.2):
    p = FancyBboxPatch((x, y), w, h, boxstyle="round,pad=0.25,rounding_size=1.2",
                       facecolor=color, edgecolor="none")
    ax.add_patch(p)
    ax.text(x + w / 2, y + h / 2, text, ha="center", va="center",
            color=text_color, fontsize=size, fontweight="bold")

def arrow(x1, y1, x2, y2, color=GRAY):
    a = FancyArrowPatch((x1, y1), (x2, y2), arrowstyle="-|>", mutation_scale=9,
                        color=color, lw=1.1, shrinkA=0, shrinkB=0)
    ax.add_patch(a)

# Feature branches
features = [
    ("HU-01\nURL", "2c2282b"),
    ("HU-02\nTexto", "a67afc3"),
    ("HU-03\nTamaño/color", "df31b74"),
    ("HU-04\nHistorial", "8c00207"),
    ("HU-05\nPruebas", "95cd33b"),
]
y0 = 78
for i, (label, sha) in enumerate(features):
    y = y0 - i * 14
    box(2, y, 20, 10, label, BLUE, size=6.6)
    ax.text(12, y - 2.2, sha, ha="center", va="top", color=GRAY, fontsize=5.8)
    arrow(22.5, y + 5, 31, 50, color="#9DB7D5")

# develop
box(31, 42, 16, 16, "develop\nintegración", NAVY, size=7.0)
arrow(47.5, 50, 56, 50, color=NAVY)

# testing
box(56, 42, 14, 16, "testing\npruebas", ORANGE, size=7.0)
arrow(70.5, 50, 78, 50, color=ORANGE)

# main
box(78, 40, 19, 20, "main\nv1.1.0", "#375623", size=7.4)

# labels
ax.text(12, 92, "Ramas feature", ha="center", va="center", color=GRAY,
        fontsize=7.2, fontweight="bold")
ax.text(39, 92, "Integración", ha="center", va="center", color=GRAY,
        fontsize=7.2, fontweight="bold")
ax.text(63, 92, "Verificación", ha="center", va="center", color=GRAY,
        fontsize=7.2, fontweight="bold")
ax.text(87.5, 92, "Liberación", ha="center", va="center", color=GRAY,
        fontsize=7.2, fontweight="bold")

ax.text(50, 8, "Cada historia se trabaja en su rama, se integra en develop con merge --no-ff,\n"
               "se verifica en testing y se libera en main con el tag v1.1.0.",
        ha="center", va="center", color="#404040", fontsize=6.6)

fig.savefig("/home/andres/Ibero/MantenimientoSoftware/tarea4-generator-qr/docs/figura1_flujo_ramas.png",
            dpi=300, facecolor="white", bbox_inches="tight", pad_inches=0.05)
print("ok")