import ghidra.app.script.GhidraScript;
import ghidra.app.decompiler.*;
import ghidra.program.model.listing.*;
import ghidra.program.model.address.*;
import java.io.*;

public class Decomp extends GhidraScript {
    public void run() throws Exception {
        String[] a = getScriptArgs();
        long addr = Long.decode(a[0]);
        String outPath = a[1];
        Address ad = currentProgram.getAddressFactory().getDefaultAddressSpace().getAddress(addr);
        Function f = getFunctionContaining(ad);
        if (f == null) { println("no function at " + a[0]); return; }
        DecompInterface d = new DecompInterface();
        d.openProgram(currentProgram);
        DecompileResults res = d.decompileFunction(f, 60, monitor);
        String code = res != null && res.decompileCompleted() ? res.getDecompiledFunction().getC() : "DECOMP_FAILED";
        java.nio.file.Files.write(java.nio.file.Paths.get(outPath), code.getBytes("UTF-8"));
        println("WROTE " + outPath + " len=" + code.length());
    }
}