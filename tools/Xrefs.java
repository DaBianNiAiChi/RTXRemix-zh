import ghidra.app.script.GhidraScript;
import ghidra.program.model.listing.*;
import ghidra.program.model.address.*;
import ghidra.program.model.symbol.*;
import java.util.*;

public class Xrefs extends GhidraScript {
    static String q(String s){
        if (s==null) return "";
        s = s.replace("\\","\\\\").replace("\"","\\\"").replace("\n","\\n").replace("\r","\\r").replace("\t","\\t");
        return "\"" + s + "\"";
    }
    public void run() throws Exception {
        String[] a = getScriptArgs();
        String pat = a[0];
        ReferenceManager rm = currentProgram.getReferenceManager();
        Listing listing = currentProgram.getListing();
        DataIterator di = listing.getDefinedData(true);
        int matched = 0;
        while (di.hasNext()) {
            Data d = di.next();
            Object v = d.getValue();
            if (!(v instanceof String)) continue;
            String s = (String) v;
            if (s.contains(pat)) {
                matched++;
                Address ad = d.getAddress();
                StringBuilder sb = new StringBuilder();
                sb.append("STRING ").append(ad).append(" ").append(q(s));
                for (Reference r : rm.getReferencesTo(ad)) {
                    sb.append("  XREF ").append(r.getFromAddress()).append(" [").append(r.getReferenceType()).append("]");
                }
                println(sb.toString());
            }
        }
        println("MATCHED " + matched);
    }
}