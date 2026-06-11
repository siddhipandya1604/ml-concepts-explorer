"use client";

import { useEffect, useRef, useState } from "react";
import * as d3 from "d3";
import { DIGIT_COLORS } from "@/app/lib/constants";

export interface ScatterDatum {
  id: number;
  x: number;
  y: number;
}

interface InteractiveScatterProps<T extends ScatterDatum> {
  data: T[];
  width?: number;
  height?: number;
  colorKey: (point: T) => number;
  colorScale?: readonly string[];
  highlightId?: number | null;
  onHover?: (point: T | null) => void;
  onClick?: (point: T) => void;
  showTooltip?: boolean;
  tooltipLabel?: (point: T) => string;
  xAxisLabel?: string;
  yAxisLabel?: string;
}

const DEFAULT_WIDTH = 900;
const DEFAULT_HEIGHT = 500;
const MARGIN = 50;

export default function InteractiveScatter<T extends ScatterDatum>({
  data,
  width = DEFAULT_WIDTH,
  height = DEFAULT_HEIGHT,
  colorKey,
  colorScale = DIGIT_COLORS,
  highlightId = null,
  onHover,
  onClick,
  showTooltip = true,
  tooltipLabel,
  xAxisLabel = "Dimension 1",
  yAxisLabel = "Dimension 2",
}: InteractiveScatterProps<T>) {
  const svgRef = useRef<SVGSVGElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<T | null>(null);
  const [hoveredLegendClass, setHoveredLegendClass] = useState<number | null>(null);

  // Initial draw and update when data or base parameters change
  useEffect(() => {
    if (!svgRef.current || data.length === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const xExtent = d3.extent(data, (d) => d.x) as [number, number];
    const yExtent = d3.extent(data, (d) => d.y) as [number, number];

    // Padding to prevent points sitting on the absolute edge
    const xRange = xExtent[1] - xExtent[0] || 1;
    const yRange = yExtent[1] - yExtent[0] || 1;
    const paddedXDomain = [xExtent[0] - xRange * 0.05, xExtent[1] + xRange * 0.05];
    const paddedYDomain = [yExtent[0] - yRange * 0.05, yExtent[1] + yRange * 0.05];

    const xScale = d3
      .scaleLinear()
      .domain(paddedXDomain)
      .range([MARGIN + 15, width - MARGIN - 15]);

    const yScale = d3
      .scaleLinear()
      .domain(paddedYDomain)
      .range([height - MARGIN - 15, MARGIN + 15]);

    const color = d3
      .scaleOrdinal<string>()
      .domain(colorScale.map((_, i) => String(i)))
      .range([...colorScale]);

    // Grid lines & Axes Group
    const gridAndAxes = svg.append("g").attr("class", "grid-and-axes");

    // Grid lines
    const xAxisGrid = d3.axisBottom(xScale).tickSize(-height + 2 * MARGIN).tickFormat(() => "").ticks(8);
    const yAxisGrid = d3.axisLeft(yScale).tickSize(-width + 2 * MARGIN).tickFormat(() => "").ticks(8);

    gridAndAxes.append("g")
      .attr("class", "x-grid")
      .attr("transform", `translate(0, ${height - MARGIN})`)
      .call(xAxisGrid)
      .selectAll("line")
      .attr("stroke", "rgba(255, 255, 255, 0.03)")
      .attr("stroke-dasharray", "3 3");

    gridAndAxes.append("g")
      .attr("class", "y-grid")
      .attr("transform", `translate(${MARGIN}, 0)`)
      .call(yAxisGrid)
      .selectAll("line")
      .attr("stroke", "rgba(255, 255, 255, 0.03)")
      .attr("stroke-dasharray", "3 3");

    // Axis ticks and line
    const xAxis = d3.axisBottom(xScale).ticks(8).tickSize(5);
    const yAxis = d3.axisLeft(yScale).ticks(6).tickSize(5);

    const xAxisG = gridAndAxes.append("g")
      .attr("transform", `translate(0, ${height - MARGIN})`)
      .call(xAxis);
    xAxisG.selectAll("text").attr("fill", "#64748b").style("font-size", "10px").style("font-family", "Inter, sans-serif");
    xAxisG.selectAll("line").attr("stroke", "#1e293b");
    xAxisG.select(".domain").attr("stroke", "#1e293b");

    const yAxisG = gridAndAxes.append("g")
      .attr("transform", `translate(${MARGIN}, 0)`)
      .call(yAxis);
    yAxisG.selectAll("text").attr("fill", "#64748b").style("font-size", "10px").style("font-family", "Inter, sans-serif");
    yAxisG.selectAll("line").attr("stroke", "#1e293b");
    yAxisG.select(".domain").attr("stroke", "#1e293b");

    // Main scatter group
    const g = svg.append("g").attr("class", "scatter-points");

    const zoom = d3
      .zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.5, 30])
      .on("zoom", (event) => {
        g.attr("transform", event.transform.toString());
        // Also transform gridlines/axes to make them move relative to the view
        const newXScale = event.transform.rescaleX(xScale);
        const newYScale = event.transform.rescaleY(yScale);
        
        xAxisG.call(xAxis.scale(newXScale));
        yAxisG.call(yAxis.scale(newYScale));
        
        // Update tick styles
        xAxisG.selectAll("text").attr("fill", "#64748b").style("font-size", "10px");
        xAxisG.selectAll("line").attr("stroke", "#1e293b");
        yAxisG.selectAll("text").attr("fill", "#64748b").style("font-size", "10px");
        yAxisG.selectAll("line").attr("stroke", "#1e293b");

        // Reposition grid lines during zoom
        gridAndAxes.select<SVGGElement>(".x-grid").call(xAxisGrid.scale(newXScale)).selectAll("line").attr("stroke", "rgba(255, 255, 255, 0.03)").attr("stroke-dasharray", "3 3");
        gridAndAxes.select<SVGGElement>(".y-grid").call(yAxisGrid.scale(newYScale)).selectAll("line").attr("stroke", "rgba(255, 255, 255, 0.03)").attr("stroke-dasharray", "3 3");

        // Update pulsing highlight position
        if (highlightId !== null) {
          const target = data.find(d => d.id === highlightId);
          if (target) {
            const px = newXScale(target.x);
            const py = newYScale(target.y);
            svg.select(".selected-glow").attr("cx", px).attr("cy", py);
            svg.select(".selected-pulse").attr("cx", px).attr("cy", py);
            svg.select(".selected-label").attr("x", px + 12).attr("y", py - 4);
          }
        }
      });

    svg.call(zoom);

    const circles = g
      .selectAll<SVGCircleElement, T>("circle")
      .data(data, (d) => String(d.id))
      .join("circle")
      .attr("cx", (d) => xScale(d.x))
      .attr("cy", (d) => yScale(d.y))
      .attr("r", (d) => (highlightId === d.id ? 7 : 3))
      .attr("fill", (d) => color(String(colorKey(d) % colorScale.length)))
      .attr("opacity", (d) =>
        highlightId !== null && highlightId !== d.id ? 0.2 : 0.75
      )
      .attr("stroke", (d) =>
        highlightId === d.id ? "#ffffff" : "transparent"
      )
      .attr("stroke-width", (d) => (highlightId === d.id ? 2 : 0))
      .style("cursor", "pointer");

    circles
      .on("mouseenter", function (event, d) {
        d3.select(this)
          .transition()
          .duration(100)
          .attr("r", 7)
          .attr("opacity", 1)
          .attr("stroke", "#ffffff")
          .attr("stroke-width", 1.5);
        
        setHovered(d);
        onHover?.(d);

        if (showTooltip && tooltipRef.current) {
          const label = tooltipLabel
            ? tooltipLabel(d)
            : `ID ${d.id}`;
          tooltipRef.current.textContent = label;
          tooltipRef.current.style.opacity = "1";
          tooltipRef.current.style.left = `${event.offsetX + 12}px`;
          tooltipRef.current.style.top = `${event.offsetY - 8}px`;
        }
      })
      .on("mousemove", function (event) {
        if (showTooltip && tooltipRef.current) {
          tooltipRef.current.style.left = `${event.offsetX + 12}px`;
          tooltipRef.current.style.top = `${event.offsetY - 8}px`;
        }
      })
      .on("mouseleave", function (_, d) {
        d3.select(this)
          .transition()
          .duration(150)
          .attr("r", highlightId === d.id ? 7 : 3)
          .attr("opacity", highlightId !== null && highlightId !== d.id ? 0.2 : 0.75)
          .attr("stroke", highlightId === d.id ? "#ffffff" : "transparent")
          .attr("stroke-width", highlightId === d.id ? 2 : 0);
        
        setHovered(null);
        onHover?.(null);

        if (tooltipRef.current) {
          tooltipRef.current.style.opacity = "0";
        }
      })
      .on("click", (_, d) => {
        onClick?.(d);
      });

    // Static pulsing overlay for the selected digit
    if (highlightId !== null) {
      const targetPoint = data.find((d) => d.id === highlightId);
      if (targetPoint) {
        const hX = xScale(targetPoint.x);
        const hY = yScale(targetPoint.y);

        // Glow ring
        svg.append("circle")
          .attr("class", "selected-glow")
          .attr("cx", hX)
          .attr("cy", hY)
          .attr("r", 9)
          .attr("fill", "none")
          .attr("stroke", "#3b82f6")
          .attr("stroke-width", 2)
          .attr("opacity", 0.6);

        // Pulsing ring
        const pulse = svg.append("circle")
          .attr("class", "selected-pulse")
          .attr("cx", hX)
          .attr("cy", hY)
          .attr("r", 9)
          .attr("fill", "none")
          .attr("stroke", "#60a5fa")
          .attr("stroke-width", 1.5)
          .attr("opacity", 0.8);

        // Animate the pulse ring
        const runPulse = () => {
          pulse
            .attr("r", 9)
            .attr("opacity", 0.8)
            .transition()
            .duration(2000)
            .ease(d3.easeCubicOut)
            .attr("r", 25)
            .attr("opacity", 0)
            .on("end", runPulse);
        };
        runPulse();

        // Label
        svg.append("text")
          .attr("class", "selected-label")
          .attr("x", hX + 12)
          .attr("y", hY - 4)
          .text("Your Digit")
          .attr("fill", "#60a5fa")
          .attr("font-size", "10px")
          .attr("font-weight", "bold")
          .attr("font-family", "Inter, sans-serif")
          .attr("stroke", "#090d16")
          .attr("stroke-width", 3)
          .attr("paint-order", "stroke");
      }
    }

    return () => {
      svg.on(".zoom", null);
    };
  }, [data, width, height, colorKey, colorScale, highlightId, showTooltip, tooltipLabel]);

  // Handle Legend hovering without re-drawing all elements
  useEffect(() => {
    if (!svgRef.current || data.length === 0) return;
    const svg = d3.select(svgRef.current);

    svg.select(".scatter-points")
      .selectAll("circle")
      .transition()
      .duration(120)
      .attr("opacity", function () {
        const d = d3.select(this).datum() as T;
        if (!d) return 0.75;
        
        if (hoveredLegendClass !== null) {
          const belongs = colorKey(d) === hoveredLegendClass;
          return belongs ? 0.95 : 0.05;
        }

        // Default opacity
        return highlightId !== null && highlightId !== d.id ? 0.2 : 0.75;
      })
      .attr("r", function () {
        const d = d3.select(this).datum() as T;
        if (!d) return 3;

        if (hoveredLegendClass !== null) {
          const belongs = colorKey(d) === hoveredLegendClass;
          return belongs ? 5 : 1.5;
        }

        return highlightId === d.id ? 7 : 3;
      });
  }, [hoveredLegendClass, data, colorKey, highlightId]);

  const classes = Array.from({ length: colorScale.length }, (_, i) => i);

  return (
    <div className="relative w-full rounded-xl border border-white/5 bg-slate-950/20 p-4 shadow-xl backdrop-blur-md">
      {/* Outer Labels */}
      <div className="absolute top-3 left-6 text-[10px] uppercase tracking-wider text-slate-500 font-semibold font-sans">
        Scatter Projection
      </div>
      
      {/* Y Axis Label */}
      <div className="absolute left-1.5 top-1/2 -translate-y-1/2 -rotate-90 select-none text-[9px] font-bold uppercase tracking-wider text-slate-500 font-sans">
        {yAxisLabel}
      </div>

      <svg
        ref={svgRef}
        width="100%"
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="block bg-transparent"
      />

      {/* X Axis Label */}
      <div className="mt-2 text-center select-none text-[9px] font-bold uppercase tracking-wider text-slate-500 font-sans">
        {xAxisLabel}
      </div>

      {showTooltip && (
        <div
          ref={tooltipRef}
          className="pointer-events-none absolute rounded border border-white/10 bg-slate-950/90 px-2.5 py-1.5 text-xs text-slate-200 opacity-0 transition-opacity backdrop-blur shadow-2xl z-20 font-sans font-medium"
        />
      )}

      {/* Interactive Legend */}
      <div className="mt-4 border-t border-white/5 pt-3">
        <p className="mb-2 text-center text-[10px] uppercase tracking-wider text-slate-500 font-bold font-sans">
          Hover colors below to isolate classes
        </p>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
          {classes.map((c) => (
            <div
              key={c}
              className="flex items-center gap-1.5 cursor-pointer select-none transition-transform hover:scale-105"
              onMouseEnter={() => setHoveredLegendClass(c)}
              onMouseLeave={() => setHoveredLegendClass(null)}
            >
              <div
                className="h-3 w-3 rounded-full border border-white/10"
                style={{ backgroundColor: colorScale[c % colorScale.length] }}
              />
              <span className="font-mono text-xs font-semibold text-slate-400 hover:text-slate-200">
                {c}
              </span>
            </div>
          ))}
        </div>
      </div>

      {hovered && (
        <p className="mt-3 text-center text-xs text-slate-500 font-sans">
          Point ID {hovered.id} · Scroll wheel to zoom, drag to pan the space
        </p>
      )}
    </div>
  );
}
