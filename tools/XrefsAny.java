import ghidra.app.script.GhidraScript;
import ghidra.program.model.listing.*;
import ghidra.program.model.address.*;
import ghidra.program.model.symbol.*;
import java.util.*;

public class XrefsAny extends GhidraScript {
    public void run() throws Exception {
        String[] a = getScriptArgs();
        ReferenceManager rm = currentProgram.getReferenceManager();
        AddressFactory af = currentProgram.getAddressFactory();
        AddressSpace sp = af.getDefaultAddressSpace();
        for (String addrStr : a) {
            long v = Long.decode(addrStr);
            Address dst = sp.getAddress(v);
            println("TARGET " + dst + " (" + addrStr + ")");
            for (Reference r : rm.getReferencesTo(dst)) {
                println("  FROM " + r.getFromAddress() + " [" + r.getReferenceType() + "]");
                ghidra.program.model.listing.Function f = getFunctionContaining(r.getFromAddress());
                println("    FUNC " + (f==null? "null" : f.getName() + " @" + f.getEntryPoint()));
            }
        }
        println("DONE");
    }
}