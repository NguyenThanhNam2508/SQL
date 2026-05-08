import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { ScrollArea } from '../ui/scroll-area';
import { Copy, Terminal, Database, Info } from 'lucide-react';

export function Explorer({ schema, results, error, isSuccess, executionFlow }) {
  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="w-full h-full flex flex-col bg-card">
      {/* Schema Explorer */}
      <div className="flex-1 min-h-0 border-b flex flex-col">
        <div className="p-4 border-b bg-muted/30 flex items-center gap-2">
          <Database className="w-4 h-4 text-primary" />
          <h2 className="font-bold text-sm">Schema Explorer</h2>
        </div>
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {schema.map((table) => (
              <Card key={table.name} className="overflow-hidden bg-background">
                <CardHeader className="p-3 bg-muted/50 pb-3 flex flex-row items-center justify-between group">
                  <CardTitle className="text-sm font-mono text-primary">{table.name}</CardTitle>
                  <button onClick={() => handleCopy(table.name)} className="opacity-0 group-hover:opacity-100 transition-opacity" title="Copy table name">
                    <Copy className="w-3 h-3 text-muted-foreground hover:text-foreground" />
                  </button>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-border/50">
                    {table.columns.map(col => (
                      <div key={col.name} className="flex justify-between items-center px-3 py-2 text-xs group hover:bg-muted/30">
                        <span className="font-mono text-muted-foreground">{col.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] uppercase text-muted-foreground/70">{col.type}</span>
                          <button onClick={() => handleCopy(col.name)} className="opacity-0 group-hover:opacity-100 transition-opacity" title="Copy column name">
                            <Copy className="w-3 h-3 text-muted-foreground hover:text-foreground" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Result / Console Area */}
      <div className="flex-[1.5] min-h-0 flex flex-col border-t">
        <div className="p-4 border-b bg-muted/30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-muted-foreground" />
            <h2 className="font-bold text-sm">Console / Results</h2>
          </div>
          {isSuccess && <span className="text-xs font-medium text-green-500 bg-green-500/10 px-2 py-1 rounded-full">Correct Answer!</span>}
        </div>
        
        <div className="flex-1 overflow-hidden flex flex-col">
          {(results !== null || error !== null) && executionFlow && (
            <div className="px-4 py-2 bg-muted/20 border-b flex items-center gap-2 text-slate-500 italic text-xs shrink-0">
              <Info className="w-3 h-3" />
              <span>{executionFlow}</span>
            </div>
          )}
          {error ? (
            <div className="p-4 bg-destructive/10 text-destructive text-sm font-mono h-full overflow-auto">
              {error}
            </div>
          ) : results && results.length > 0 ? (
            <div className="flex-1 overflow-auto bg-background p-4">
              <div className="rounded-md border overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50 hover:bg-muted/50">
                      {results[0].columns.map((col, i) => (
                        <TableHead key={i} className="font-mono text-xs">{col}</TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {results[0].values.map((row, rowIndex) => (
                      <TableRow key={rowIndex}>
                        {row.map((cell, cellIndex) => (
                          <TableCell key={cellIndex} className="font-mono text-xs text-muted-foreground">
                            {cell === null ? <span className="italic text-muted-foreground/50">NULL</span> : String(cell)}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center text-sm text-muted-foreground italic">
              Run a query to see results
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
