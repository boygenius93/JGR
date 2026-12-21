"""Set PDF metadata and add fillable text fields measured from the HTML."""

import json
import sys

from pypdf import PdfReader, PdfWriter
from pypdf.generic import (
    ArrayObject,
    BooleanObject,
    DictionaryObject,
    FloatObject,
    NameObject,
    NumberObject,
    TextStringObject,
)

CSS_PX_TO_PT = 72 / 96
PAGE_HEIGHT = 11 * 72
# Keep typed text inside the drawn border.
INSET = 3.0


def text_field(name, tooltip, rect, multiline, page_ref):
    flags = 4096 if multiline else 0
    field = DictionaryObject()
    field.update({
        NameObject("/Type"): NameObject("/Annot"),
        NameObject("/Subtype"): NameObject("/Widget"),
        NameObject("/FT"): NameObject("/Tx"),
        NameObject("/T"): TextStringObject(name),
        NameObject("/TU"): TextStringObject(tooltip),
        NameObject("/V"): TextStringObject(""),
        NameObject("/DV"): TextStringObject(""),
        NameObject("/Ff"): NumberObject(flags),
        NameObject("/Rect"): ArrayObject([FloatObject(round(value, 2)) for value in rect]),
        NameObject("/F"): NumberObject(4),
        NameObject("/DA"): TextStringObject("/Helv 9 Tf 0.08235 0.08627 0.10196 rg"),
        NameObject("/Q"): NumberObject(0),
        NameObject("/BS"): DictionaryObject({
            NameObject("/W"): NumberObject(0),
            NameObject("/S"): NameObject("/S"),
        }),
        NameObject("/MK"): DictionaryObject({
            NameObject("/BG"): ArrayObject([FloatObject(1), FloatObject(1), FloatObject(1)]),
        }),
        NameObject("/P"): page_ref,
    })
    return field


def stamp(spec):
    reader = PdfReader(spec["path"])
    writer = PdfWriter()
    writer.append(reader)

    writer.add_metadata({
        "/Title": spec["title"],
        "/Author": "JGR Talent (Just Genius Recruiting)",
        "/Subject": spec["subject"],
        "/Creator": "JGR Talent",
    })

    fields = spec.get("fields") or []
    if fields:
        page = writer.pages[0]
        font = DictionaryObject({
            NameObject("/Type"): NameObject("/Font"),
            NameObject("/Subtype"): NameObject("/Type1"),
            NameObject("/BaseFont"): NameObject("/Helvetica"),
            NameObject("/Encoding"): NameObject("/WinAnsiEncoding"),
        })
        font_ref = writer._add_object(font)
        dr = DictionaryObject({
            NameObject("/Font"): DictionaryObject({NameObject("/Helv"): font_ref}),
        })
        refs = []
        page_ref = writer.pages[0].indirect_reference
        annots = page.get("/Annots")
        if annots is None:
            annots = ArrayObject()
            page[NameObject("/Annots")] = annots

        for field in fields:
            x = field["x"] * CSS_PX_TO_PT + INSET
            y_top = field["y"] * CSS_PX_TO_PT + INSET
            width = field["width"] * CSS_PX_TO_PT - INSET * 2
            height = field["height"] * CSS_PX_TO_PT - INSET * 2
            rect = [x, PAGE_HEIGHT - y_top - height, x + width, PAGE_HEIGHT - y_top]
            widget = text_field(
                field["name"],
                field.get("tooltip") or field["name"],
                rect,
                bool(field.get("multiline")),
                page_ref,
            )
            ref = writer._add_object(widget)
            annots.append(ref)
            refs.append(ref)

        acro = DictionaryObject({
            NameObject("/Fields"): ArrayObject(refs),
            NameObject("/NeedAppearances"): BooleanObject(True),
            NameObject("/DA"): TextStringObject("/Helv 9 Tf 0.08235 0.08627 0.10196 rg"),
            NameObject("/DR"): dr,
        })
        writer._root_object.update({NameObject("/AcroForm"): writer._add_object(acro)})

    with open(spec["path"], "wb") as handle:
        writer.write(handle)


if __name__ == "__main__":
    stamp(json.load(sys.stdin))
