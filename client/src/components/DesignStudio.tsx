import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Pencil,
  Square,
  Circle,
  Type,
  Eraser,
  Download,
  Trash2,
  Undo,
  Redo,
  Grid,
  Minus,
} from "lucide-react";

type Tool = "pencil" | "line" | "rectangle" | "circle" | "text" | "eraser";

interface DrawAction {
  type: Tool;
  data: string;
}

const colorPalette = [
  "#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6",
  "#EC4899", "#06B6D4", "#000000", "#FFFFFF", "#6B7280",
];

export function DesignStudio() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [selectedTool, setSelectedTool] = useState<Tool>("pencil");
  const [selectedColor, setSelectedColor] = useState("#3B82F6");
  const [brushSize, setBrushSize] = useState(3);
  const [showGrid, setShowGrid] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [history, setHistory] = useState<DrawAction[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [textInput, setTextInput] = useState("");
  const lastPoint = useRef<{ x: number; y: number } | null>(null);
  const startPoint = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    saveToHistory();
  }, []);

  useEffect(() => {
    if (showGrid) drawGrid();
  }, [showGrid]);

  const drawGrid = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const gridSize = 20;
    ctx.strokeStyle = "#E5E7EB";
    ctx.lineWidth = 0.5;

    for (let x = 0; x <= canvas.width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }

    for (let y = 0; y <= canvas.height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }
  };

  const getCoordinates = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    
    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    return {
      x: (clientX - rect.left) * (canvas.width / rect.width),
      y: (clientY - rect.top) * (canvas.height / rect.height),
    };
  };

  const saveToHistory = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const newAction: DrawAction = {
      type: selectedTool,
      data: canvas.toDataURL(),
    };
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newAction);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if ('touches' in e) {
      // Prevent scrolling when drawing on touch devices
      e.preventDefault();
    }
    const { x, y } = getCoordinates(e);
    setIsDrawing(true);
    lastPoint.current = { x, y };
    startPoint.current = { x, y };

    if (selectedTool === "text" && textInput) {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (ctx) {
        ctx.font = `${brushSize * 6}px Inter, sans-serif`;
        ctx.fillStyle = selectedColor;
        ctx.fillText(textInput, x, y);
        saveToHistory();
      }
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !lastPoint.current) return;
    if ('touches' in e) {
      e.preventDefault();
    }
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;

    const { x, y } = getCoordinates(e);

    if (selectedTool === "pencil" || selectedTool === "eraser") {
      ctx.beginPath();
      ctx.moveTo(lastPoint.current.x, lastPoint.current.y);
      ctx.lineTo(x, y);
      ctx.strokeStyle = selectedTool === "eraser" ? "#FFFFFF" : selectedColor;
      ctx.lineWidth = selectedTool === "eraser" ? brushSize * 3 : brushSize;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke();
      lastPoint.current = { x, y };
    }
  };

  const stopDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !startPoint.current) {
      setIsDrawing(false);
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) {
      setIsDrawing(false);
      return;
    }

    let x, y;
    if ('changedTouches' in e) {
      const rect = canvas!.getBoundingClientRect();
      x = (e.changedTouches[0].clientX - rect.left) * (canvas!.width / rect.width);
      y = (e.changedTouches[0].clientY - rect.top) * (canvas!.height / rect.height);
    } else {
      const coords = getCoordinates(e as React.MouseEvent<HTMLCanvasElement>);
      x = coords.x;
      y = coords.y;
    }

    if (selectedTool === "line") {
      ctx.beginPath();
      ctx.moveTo(startPoint.current.x, startPoint.current.y);
      ctx.lineTo(x, y);
      ctx.strokeStyle = selectedColor;
      ctx.lineWidth = brushSize;
      ctx.stroke();
    } else if (selectedTool === "rectangle") {
      ctx.beginPath();
      ctx.strokeStyle = selectedColor;
      ctx.lineWidth = brushSize;
      ctx.strokeRect(
        startPoint.current.x,
        startPoint.current.y,
        x - startPoint.current.x,
        y - startPoint.current.y
      );
    } else if (selectedTool === "circle") {
      const radius = Math.sqrt(
        Math.pow(x - startPoint.current.x, 2) + Math.pow(y - startPoint.current.y, 2)
      );
      ctx.beginPath();
      ctx.arc(startPoint.current.x, startPoint.current.y, radius, 0, 2 * Math.PI);
      ctx.strokeStyle = selectedColor;
      ctx.lineWidth = brushSize;
      ctx.stroke();
    }

    setIsDrawing(false);
    lastPoint.current = null;
    startPoint.current = null;
    
    if (selectedTool !== "text") {
      saveToHistory();
    }
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (ctx && canvas) {
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (showGrid) drawGrid();
      saveToHistory();
    }
  };

  const undo = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      restoreFromHistory(history[newIndex]);
    }
  };

  const redo = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      restoreFromHistory(history[newIndex]);
    }
  };

  const restoreFromHistory = (action: DrawAction) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx || !canvas) return;

    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
    };
    img.src = action.data;
  };

  const downloadCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "design-dreamz-creation.png";
    link.href = canvas.toDataURL();
    link.click();
  };

  const tools = [
    { id: "pencil" as Tool, icon: Pencil, label: "Pencil" },
    { id: "line" as Tool, icon: Minus, label: "Line" },
    { id: "rectangle" as Tool, icon: Square, label: "Rectangle" },
    { id: "circle" as Tool, icon: Circle, label: "Circle" },
    { id: "text" as Tool, icon: Type, label: "Text" },
    { id: "eraser" as Tool, icon: Eraser, label: "Eraser" },
  ];

  return (
    <section
      id="design-studio"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30"
      data-testid="section-design-studio"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Design Studio</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Create your own designs right here! Use our interactive tools to sketch your ideas
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          <Card className="flex-1 overflow-visible">
            <CardContent className="p-4">
              <canvas
                ref={canvasRef}
                width={800}
                height={500}
                className="w-full border rounded-md cursor-crosshair bg-white touch-none"
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                onTouchStart={startDrawing}
                onTouchMove={draw}
                onTouchEnd={stopDrawing}
                data-testid="canvas-design"
              />
            </CardContent>
          </Card>

          <Card className="lg:w-72 overflow-visible">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">Tools</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-3 gap-2">
                {tools.map((tool) => (
                  <Button
                    key={tool.id}
                    size="icon"
                    variant={selectedTool === tool.id ? "default" : "outline"}
                    onClick={() => setSelectedTool(tool.id)}
                    title={tool.label}
                    data-testid={`button-tool-${tool.id}`}
                  >
                    <tool.icon className="h-4 w-4" />
                  </Button>
                ))}
              </div>

              {selectedTool === "text" && (
                <div className="space-y-2">
                  <Label>Text Content</Label>
                  <Input
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                    placeholder="Enter text..."
                    data-testid="input-text-content"
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label>Colors</Label>
                <div className="grid grid-cols-5 gap-2">
                  {colorPalette.map((color) => (
                    <button
                      key={color}
                      className={`w-8 h-8 rounded-md border-2 transition-all ${
                        selectedColor === color
                          ? "border-primary scale-110"
                          : "border-transparent"
                      }`}
                      style={{ backgroundColor: color }}
                      onClick={() => setSelectedColor(color)}
                      data-testid={`button-color-${color.replace("#", "")}`}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Brush Size: {brushSize}px</Label>
                <Slider
                  value={[brushSize]}
                  onValueChange={(v) => setBrushSize(v[0])}
                  min={1}
                  max={20}
                  step={1}
                  data-testid="slider-brush-size"
                />
              </div>

              <div className="flex gap-2 flex-wrap">
                <Button
                  size="icon"
                  variant="outline"
                  onClick={undo}
                  disabled={historyIndex <= 0}
                  title="Undo"
                  data-testid="button-undo"
                >
                  <Undo className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  onClick={redo}
                  disabled={historyIndex >= history.length - 1}
                  title="Redo"
                  data-testid="button-redo"
                >
                  <Redo className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant={showGrid ? "default" : "outline"}
                  onClick={() => setShowGrid(!showGrid)}
                  title="Toggle Grid"
                  data-testid="button-grid"
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  onClick={clearCanvas}
                  title="Clear"
                  data-testid="button-clear"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>

              <Button
                className="w-full gap-2"
                onClick={downloadCanvas}
                data-testid="button-download"
              >
                <Download className="h-4 w-4" />
                Download Design
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
