import ghidra.app.script.GhidraScript;
import ghidra.program.model.listing.*;
import ghidra.program.model.address.*;
import java.io.*;
import java.nio.charset.StandardCharsets;

public class DumpStrings extends GhidraScript {
    @Override
    public void run() throws Exception {
        String[] args = getScriptArgs();
        String outPath = args.length > 0 ? args[0] : "C:\\Users\\DaBianNiAiChi\\Desktop\\ghidra-rtxremix\\strings.txt";
        Listing listing = currentProgram.getListing();
        DataIterator it = listing.getDefinedData(true);
        BufferedWriter w = new BufferedWriter(new OutputStreamWriter(new FileOutputStream(outPath), StandardCharsets.UTF_8));
        int n = 0;
        while (it.hasNext()) {
            Data d = it.next();
            Object v = d.getValue();
            if (v instanceof String) {
                String s = (String) v;
                if (s.length() >= 2) {
                    Address a = d.getAddress();
                    w.write(a.toString() + "\t" + s.length() + "\t" + s.replace("\n","\\n").replace("\r","\\r").replace("\t"," "));
                    w.newLine();
                    n++;
                }
            }
        }
        w.close();
        println("WROTE " + n + " strings to " + outPath);
    }
}