import ghidra.app.script.GhidraScript;
import ghidra.program.model.listing.*;
import ghidra.program.model.address.*;
import ghidra.program.model.symbol.*;
import java.util.*;

public class XrefsUI extends GhidraScript {
    static String q(String s){
        if (s==null) return "";
        s = s.replace("\\","\\\\").replace("\"","\\\"").replace("\n","\\n").replace("\r","\\r").replace("\t","\\t");
        return "\"" + s + "\"";
    }
    public void run() throws Exception {
        Address lo = currentProgram.getAddressFactory().getDefaultAddressSpace().getAddress(0x1924d06f8L);
        Address hi = currentProgram.getAddressFactory().getDefaultAddressSpace().getAddress(0x1924d0d08L);
        ReferenceManager rm = currentProgram.getReferenceManager();
        Listing listing = currentProgram.getListing();
        // iterate all references where toAddress in range
        int n = 0;
        AddressIterator it = rm.getReferenceDestinationIterator(lo, true);
        while (it.hasNext()) {
            Address dst = it.next();
            if (dst.compareTo(hi) > 0) break;
            if (dst.compareTo(lo) < 0) continue;
            Data d = listing.getDefinedDataAt(dst);
            String sval = "";
            if (d != null && d.getValue() instanceof String) sval = (String)d.getValue();
            String srcs = "";
            for (Reference r : rm.getReferencesTo(dst)) {
                srcs += " " + r.getFromAddress() + "[" + r.getReferenceType() + "]";
            }
            println("DST " + dst + " LEN=" + (sval==null?0:sval.length()) + " S=" + q(sval) + " FROM" + srcs);
            n++;
        }
        println("COUNT " + n);
    }
}