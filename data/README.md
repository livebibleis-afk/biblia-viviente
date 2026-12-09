# Datos de la Biblia

El texto de Reina-Valera 1909 (dominio público) está partido para que la página no lo baje entero al abrir.

| Archivo | Qué es |
| --- | --- |
| `rvr1909.json` | Biblia completa. Es la fuente; la página no la pide. |
| `rvr1909/index.json` | Nombres y cantidad de capítulos. |
| `rvr1909/<libro>/<capítulo>.json` | Versículos de un capítulo. Se pide al abrirlo. |
| `rvr1909/search.txt` | Índice para buscar palabras. Se pide al buscar, no al abrir la página. |
| `../js/rvr-catalog.js` | El mismo índice, para pintarlo sin una petición extra. |

Para regenerar el índice y los capítulos después de editar `rvr1909.json`:

```bash
python3 tools/split_bible.py
```
