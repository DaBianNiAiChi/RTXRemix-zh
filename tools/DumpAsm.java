import ghidra.app.script.GhidraScript;
import ghidra.program.model.listing.*;
import ghidra.program.model.address.*;
import java.io.*;

public class DumpAsm extends GhidraScript {
    public void run() throws Exception {
        String[] a = getScriptArgs();
        long start = Long.decode(a[0]);
        long end = Long.decode(a[1]);
        String outPath = a[2];
        Address s = currentProgram.getAddressFactory().getDefaultAddressSpace().getAddress(start);
        Address e = currentProgram.getAddressFactory().getDefaultAddressSpace().getAddress(end);
        Listing lst = currentProgram.getListing();
        InstructionIterator it = lst.getInstructions(s, true);
        StringBuilder sb = new StringBuilder();
        while (it.hasNext()) {
            Instruction ins = it.next();
            if (ins.getAddress().compareTo(e) > 0) break;
            sb.append(ins.getAddress()).append("  ").append(ins.toString()).append("\n");
        }
        java.nio.file.Files.write(java.nio.file.Paths.get(outPath), sb.toString().getBytes("UTF-8"));
        println("WROTE " + outPath);
    }
}