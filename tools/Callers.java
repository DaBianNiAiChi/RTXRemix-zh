import ghidra.app.script.GhidraScript;
import ghidra.program.model.listing.*;
import ghidra.program.model.address.*;
import ghidra.program.model.symbol.*;
import java.util.*;

public class Callers extends GhidraScript {
    public void run() throws Exception {
        String[] a = getScriptArgs();
        ReferenceManager rm = currentProgram.getReferenceManager();
        AddressSpace sp = currentProgram.getAddressFactory().getDefaultAddressSpace();
        for (String arg : a) {
            long v = Long.decode(arg);
            Address tgt = sp.getAddress(v);
            println("TARGET " + tgt);
            for (Reference r : rm.getReferencesTo(tgt)) {
                Function f = getFunctionContaining(r.getFromAddress());
                println("  FROM " + r.getFromAddress() + " [" + r.getReferenceType() + "]  in " + (f==null?"?":f.getName()+"@"+f.getEntryPoint()));
            }
        }
    }
}