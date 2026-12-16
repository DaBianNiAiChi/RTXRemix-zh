# -*- coding: utf-8 -*-
# Dump defined string data (and their references) to a json file
import json, os

out = getScriptArgs()[0]

# iterate defined data
data = currentProgram.getListing().getDefinedData(True)
from ghidra.program.model.data import StringDataType, TerminatedStringDataType, UnicodeDataType, StringDataInstance
rows = []
for d in data:
    try:
        if isinstance(d.getValue(), str):
            s = d.getValue()
            if s and len(s) >= 3 and len(s) < 400:
                refs = []
                for r in d.getReferenceIteratorTo() if hasattr(d,'getReferenceIteratorTo') else []:
                    pass
                rows.append({"addr": str(d.getAddress()), "len": len(s), "value": s})
    except Exception:
        pass

with open(out, 'w', encoding='utf-8') as f:
    json.dump(rows, f, ensure_ascii=False, indent=1)
print("WROTE %d strings" % len(rows))
