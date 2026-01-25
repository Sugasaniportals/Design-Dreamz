import { useState, useRef, useEffect, useCallback } from "react";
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
  MousePointer,
  Move,
} from "lucide-react";

type Tool = "pencil" | "line" | "rectangle" | "circle" | "text" | "eraser" | "select" | "move";

interface Shape {
  id: string;
  type: Tool;
  x: number;
  y: number;
  endX?: number;
  endY?: number;
  width?: number;
  height?: number;
  radius?: number;
  text?: string;
  color: string;
  lineWidth: number;
}

interface DrawAction {
  shapes: Shape[];
}

const colorPalette = [
  "#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6",
  "#EC4899", "#06B6D4", "#000000", "#FFFFFF", "#6B7280",
];

// Helper to generate unique IDs
const generateId = () => Math.random().toString(36).substr(2, 9);

export function DesignStudio() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [selectedTool, setSelectedTool] = useState<Tool>("pencil");
  const [selectedColor, setSelectedColor] = useState("#3B82F6");
  const [brushSize, setBrushSize] = useState(3);
  const [showGrid, setShowGrid] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [shapes, setShapes] = useState<Shape[]>([]);
  const [history, setHistory] = useState<DrawAction[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [textInput, setTextInput] = useState("");
  const [selectedShapeId, setSelectedShapeId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragMode, setDragMode] = useState<"move" | "resize-start" | "resize-end" | null>(null);
  const lastPoint = useRef<{ x: number; y: number } | null>(null);
  const startPoint = useRef<{ x: number; y: number } | null>(null);

  // Initialize canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setShapes([]);
    saveToHistory();
  }, []);

  // Redraw when shapes change
  useEffect(() => {
    redrawCanvas();
  }, [shapes, showGrid]);

  // Save state to history
  const saveToHistory = useCallback(() => {
    const newAction: DrawAction = {
      shapes: [...shapes],
    };
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newAction);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  }, [shapes, history, historyIndex]);

  // Redraw the entire canvas
  const redrawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid if enabled
    if (showGrid) {
      drawGrid(ctx, canvas);
    }

    // Draw all shapes
    shapes.forEach((shape) => {
      drawShape(ctx, shape, shape.id === selectedShapeId);
    });
  }, [shapes, showGrid, selectedShapeId]);

  // Draw grid
  const drawGrid = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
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

  // Draw a single shape
  const drawShape = (ctx: CanvasRenderingContext2D, shape: Shape, isSelected: boolean) => {
    ctx.strokeStyle = shape.color;
    ctx.fillStyle = shape.color;
    ctx.lineWidth = shape.lineWidth;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    switch (shape.type) {
      case "pencil":
        // Freehand drawing is stored as multiple line segments
        break;
      case "line":
        ctx.beginPath();
        ctx.moveTo(shape.x, shape.y);
        ctx.lineTo(shape.endX!, shape.endY!);
        ctx.stroke();
        // Draw selection handles
        if (isSelected) {
          drawHandle(ctx, shape.x, shape.y);
          drawHandle(ctx, shape.endX!, shape.endY!);
        }
        break;
      case "rectangle":
        ctx.beginPath();
        ctx.strokeRect(shape.x, shape.y, shape.width || 0, shape.height || 0);
        if (isSelected) {
          drawHandle(ctx, shape.x, shape.y);
          drawHandle(ctx, shape.x + (shape.width || 0), shape.y + (shape.height || 0));
        }
        break;
      case "circle":
        ctx.beginPath();
        ctx.arc(shape.x, shape.y, shape.radius || 0, 0, 2 * Math.PI);
        ctx.stroke();
        if (isSelected) {
          drawHandle(ctx, shape.x, shape.y);
          drawHandle(ctx, shape.x + (shape.radius || 0), shape.y);
        }
        break;
      case "text":
        ctx.font = `${shape.lineWidth * 6}px Inter, sans-serif`;
        ctx.fillText(shape.text || "", shape.x, shape.y);
        if (isSelected) {
          const metrics = ctx.measureText(shape.text || "");
          drawHandle(ctx, shape.x, shape.y);
          drawHandle(ctx, shape.x + metrics.width, shape.y + 20);
        }
        break;
      case "eraser":
        // Eraser strokes are stored as white rectangles
        break;
    }
  };

  // Draw selection handle
  const drawHandle = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
    ctx.fillStyle = "#3B82F6";
    ctx.beginPath();
    ctx.arc(x, y, 6, 0, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 2;
    ctx.stroke();
  };

  // Get mouse/touch coordinates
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

  // Check if point is near a shape endpoint
  const getEndpointAtPoint = (x: number, y: number, shape: Shape): "start" | "end" | null => {
    const threshold = 10;
    
    switch (shape.type) {
      case "line":
        const distStart = Math.sqrt(Math.pow(x - shape.x, 2) + Math.pow(y - shape.y, 2));
        const distEnd = Math.sqrt(Math.pow(x - (shape.endX || 0), 2) + Math.pow(y - (shape.endY || 0), 2));
        if (distStart < threshold) return "start";
        if (distEnd < threshold) return "end";
        break;
      case "rectangle":
        const corners = [
          { x: shape.x, y: shape.y },
          { x: shape.x + (shape.width || 0), y: shape.y },
          { x: shape.x, y: shape.y + (shape.height || 0) },
          { x: shape.x + (shape.width || 0), y: shape.y + (shape.height || 0) },
        ];
        for (let i = 0; i < corners.length; i++) {
          const dist = Math.sqrt(Math.pow(x - corners[i].x, 2) + Math.pow(y - corners[i].y, 2));
          if (dist < threshold) return i < 2 ? "start" : "end";
        }
        break;
      case "circle":
        const centerDist = Math.sqrt(Math.pow(x - shape.x, 2) + Math.pow(y - shape.y, 2));
        const edgeX = shape.x + (shape.radius || 0);
        const edgeDist = Math.sqrt(Math.pow(x - edgeX, 2) + Math.pow(y - shape.y, 2));
        if (centerDist < threshold) return "start";
        if (edgeDist < threshold) return "end";
        break;
    }
    return null;
  };

  // Check if point is inside a shape (for selection)
  const getShapeAtPoint = (x: number, y: number): Shape | null => {
    // Check shapes in reverse order (top to bottom)
    for (let i = shapes.length - 1; i >= 0; i--) {
      const shape = shapes[i];
      const threshold = 10;

      switch (shape.type) {
        case "line":
          // Check if point is near the line
          const dist = pointToLineDistance(x, y, shape.x, shape.y, shape.endX || 0, shape.endY || 0);
          if (dist < threshold) return shape;
          break;
        case "rectangle":
          const rectLeft = Math.min(shape.x, shape.x + (shape.width || 0));
          const rectRight = Math.max(shape.x, shape.x + (shape.width || 0));
          const rectTop = Math.min(shape.y, shape.y + (shape.height || 0));
          const rectBottom = Math.max(shape.y, shape.y + (shape.height || 0));
          if (x >= rectLeft - threshold && x <= rectRight + threshold &&
              y >= rectTop - threshold && y <= rectBottom + threshold) {
            return shape;
          }
          break;
        case "circle":
          const dx = x - shape.x;
          const dy = y - shape.y;
          const distFromCenter = Math.sqrt(dx * dx + dy * dy);
          const radius = shape.radius || 0;
          if (Math.abs(distFromCenter - radius) < threshold) {
            return shape;
          }
          break;
      }
    }
    return null;
  };

  // Calculate distance from point to line segment
  const pointToLineDistance = (px: number, py: number, x1: number, y1: number, x2: number, y2: number) => {
    const A = px - x1;
    const B = py - y1;
    const C = x2 - x1;
    const D = y2 - y1;

    const dot = A * C + B * D;
    const lenSq = C * C + D * D;
    let param = -1;

    if (lenSq !== 0) param = dot / lenSq;

    let xx, yy;

    if (param < 0) {
      xx = x1;
      yy = y1;
    } else if (param > 1) {
      xx = x2;
      yy = y2;
    } else {
      xx = x1 + param * C;
      yy = y1 + param * D;
    }

    const dx = px - xx;
    const dy = py - yy;
    return Math.sqrt(dx * dx + dy * dy);
  };

  // Start drawing
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if ('touches' in e) {
      e.preventDefault();
    }
    
    const { x, y } = getCoordinates(e);
    
    // For select/move tool, handle selection and dragging
    if (selectedTool === "select" || selectedTool === "move") {
      const endpoint = selectedShapeId ? getEndpointAtPoint(x, y, shapes.find(s => s.id === selectedShapeId)!) : null;
      if (endpoint) {
        setDragMode(endpoint === "start" ? "resize-start" : "resize-end");
        setIsDragging(true);
        lastPoint.current = { x, y };
        startPoint.current = { x, y };
        return;
      }

      const shape = getShapeAtPoint(x, y);
      if (shape) {
        setSelectedShapeId(shape.id);
        setIsDragging(true);
        setDragMode("move");
        lastPoint.current = { x, y };
        startPoint.current = { x, y };
      } else {
        setSelectedShapeId(null);
      }
      return;
    }

    setIsDrawing(true);
    lastPoint.current = { x, y };
    startPoint.current = { x, y };

    // Handle text tool
    if (selectedTool === "text" && textInput) {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (ctx) {
        ctx.font = `${brushSize * 6}px Inter, sans-serif`;
        ctx.fillStyle = selectedColor;
        ctx.fillText(textInput, x, y);
        
        const newShape: Shape = {
          id: generateId(),
          type: "text",
          x,
          y,
          text: textInput,
          color: selectedColor,
          lineWidth: brushSize,
        };
        
        setShapes([...shapes, newShape]);
        saveToHistory();
      }
    }
  };

  // Draw during mouse move
  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if ('touches' in e) {
      e.preventDefault();
    }

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;

    const { x, y } = getCoordinates(e);

    // Handle select/move tool dragging
    if ((selectedTool === "select" || selectedTool === "move") && isDragging && selectedShapeId) {
      const shape = shapes.find(s => s.id === selectedShapeId);
      if (!shape) return;

      const dx = x - (lastPoint.current?.x || 0);
      const dy = y - (lastPoint.current?.y || 0);

      setShapes(shapes.map(s => {
        if (s.id !== selectedShapeId) return s;

        if (dragMode === "move") {
          // Move the entire shape
          return {
            ...s,
            x: s.x + dx,
            y: s.y + dy,
            endX: (s.endX || 0) + dx,
            endY: (s.endY || 0) + dy,
          };
        } else if (dragMode === "resize-start") {
          // Resize from start point
          return {
            ...s,
            x: s.x + dx,
            y: s.y + dy,
          };
        } else if (dragMode === "resize-end") {
          // Resize from end point
          return {
            ...s,
            endX: (s.endX || 0) + dx,
            endY: (s.endY || 0) + dy,
          };
        }
        return s;
      }));

      lastPoint.current = { x, y };
      return;
    }

    if (!isDrawing || !lastPoint.current) return;

    // For drawing tools, create a new shape on mouse up, not during draw
    // This allows for smoother editing later
    lastPoint.current = { x, y };
  };

  // Stop drawing
  const stopDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if ((selectedTool === "select" || selectedTool === "move") && isDragging) {
      setIsDragging(false);
      setDragMode(null);
      if (selectedTool === "move") {
        saveToHistory();
      }
      return;
    }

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

    const startX = startPoint.current.x;
    const startY = startPoint.current.y;

    // Create shape based on tool
    let newShape: Shape | null = null;

    if (selectedTool === "pencil") {
      // For pencil, we create a small line segment
      newShape = {
        id: generateId(),
        type: "line",
        x: startX,
        y: startY,
        endX: x,
        endY: y,
        color: selectedColor,
        lineWidth: brushSize,
      };
    } else if (selectedTool === "line") {
      newShape = {
        id: generateId(),
        type: "line",
        x: startX,
        y: startY,
        endX: x,
        endY: y,
        color: selectedColor,
        lineWidth: brushSize,
      };
    } else if (selectedTool === "rectangle") {
      newShape = {
        id: generateId(),
        type: "rectangle",
        x: startX,
        y: startY,
        width: x - startX,
        height: y - startY,
        color: selectedColor,
        lineWidth: brushSize,
      };
    } else if (selectedTool === "circle") {
      const radius = Math.sqrt(
        Math.pow(x - startX, 2) + Math.pow(y - startY, 2)
      );
      newShape = {
        id: generateId(),
        type: "circle",
        x: startX,
        y: startY,
        radius,
        color: selectedColor,
        lineWidth: brushSize,
      };
    }

    if (newShape && selectedTool !== "text") {
      setShapes([...shapes, newShape]);
      saveToHistory();
    }

    setIsDrawing(false);
    lastPoint.current = null;
    startPoint.current = null;
  };

  // Clear canvas
  const clearCanvas = () => {
    setShapes([]);
    setSelectedShapeId(null);
    saveToHistory();
  };

  // Undo
  const undo = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      setShapes(history[newIndex].shapes);
      setSelectedShapeId(null);
    }
  };

  // Redo
  const redo = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      setShapes(history[newIndex].shapes);
      setSelectedShapeId(null);
    }
  };

  // Download canvas
  const downloadCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "design-dreamz-creation.png";
    link.href = canvas.toDataURL();
    link.click();
  };

  // Delete selected shape
  const deleteSelectedShape = () => {
    if (selectedShapeId) {
      setShapes(shapes.filter(s => s.id !== selectedShapeId));
      setSelectedShapeId(null);
      saveToHistory();
    }
  };

  const tools = [
    { id: "pencil" as Tool, icon: Pencil, label: "Pencil" },
    { id: "line" as Tool, icon: Minus, label: "Line" },
    { id: "rectangle" as Tool, icon: Square, label: "Rectangle" },
    { id: "circle" as Tool, icon: Circle, label: "Circle" },
    { id: "text" as Tool, icon: Type, label: "Text" },
    { id: "eraser" as Tool, icon: Eraser, label: "Eraser" },
    { id: "select" as Tool, icon: MousePointer, label: "Select" },
    { id: "move" as Tool, icon: Move, label: "Move" },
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
              <p className="text-sm text-muted-foreground mt-2 text-center">
                {selectedTool === "select" || selectedTool === "move" 
                  ? "Click on a shape to select it, then drag to move or resize"
                  : "Draw on the canvas to create shapes"}
              </p>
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
                    onClick={() => {
                      setSelectedTool(tool.id);
                      setSelectedShapeId(null);
                    }}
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

              {selectedShapeId && (selectedTool === "select" || selectedTool === "move") && (
                <div className="space-y-2">
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={deleteSelectedShape}
                    className="w-full"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete Selected
                  </Button>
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

