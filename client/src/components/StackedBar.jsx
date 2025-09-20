import React, { useRef, useEffect } from "react";
import * as d3 from "d3";

const StackedBar = ({ data }) => {
  const svgRef = useRef();
  const wrapperRef = useRef();

  useEffect(() => {
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const wrapper = wrapperRef.current;
    const width = wrapper.clientWidth;  
    const height = 450;
    const margin = { top: 20, right: 30, bottom: 60, left: 60 };

    svg.attr("width", width).attr("height", height);

   
    const grouped = d3.group(data, (d) => d.region);
    const formattedData = Array.from(grouped, ([region, values]) => {
      return {
        region,
        intensity: d3.sum(values, (d) => d.intensity || 0),
        relevance: d3.sum(values, (d) => d.relevance || 0),
        likelihood: d3.sum(values, (d) => d.likelihood || 0),
      };
    });

    const keys = ["intensity", "relevance", "likelihood"];

    const x = d3
      .scaleBand()
      .domain(formattedData.map((d) => d.region))
      .range([margin.left, width - margin.right])
      .padding(0.2);

    const y = d3
      .scaleLinear()
      .domain([
        0,
        d3.max(formattedData, (d) => d.intensity + d.relevance + d.likelihood),
      ])
      .nice()
      .range([height - margin.bottom, margin.top]);

    const color = d3
      .scaleOrdinal()
      .domain(keys)
      .range(["#3b82f6", "#f59e0b", "#ef4444"]);

    const stack = d3.stack().keys(keys);
    const stackedData = stack(formattedData);

    
    const tooltip = d3
      .select("body")
      .append("div")
      .attr(
        "class",
        "bg-white p-2 border rounded shadow-lg absolute pointer-events-none opacity-0"
      )
      .style("font-size", "12px");

    
    svg
      .append("g")
      .selectAll("g")
      .data(stackedData)
      .join("g")
      .attr("fill", (d) => color(d.key))
      .selectAll("rect")
      .data((d) => d)
      .join("rect")
      .attr("x", (d) => x(d.data.region))
      .attr("y", y(0))
      .attr("height", 0)
      .attr("width", x.bandwidth())
      .on("mouseover", (event, d) => {
        tooltip
          .html(
            `<strong>Region:</strong> ${d.data.region}<br/>
             <strong>Intensity:</strong> ${d.data.intensity}<br/>
             <strong>Relevance:</strong> ${d.data.relevance}<br/>
             <strong>Likelihood:</strong> ${d.data.likelihood}`
          )
          .transition()
          .duration(200)
          .style("opacity", 1);
      })
      .on("mousemove", (event) =>
        tooltip
          .style("left", event.pageX + 10 + "px")
          .style("top", event.pageY - 30 + "px")
      )
      .on("mouseleave", () =>
        tooltip.transition().duration(200).style("opacity", 0)
      )
      .transition()
      .duration(1000)
      .attr("y", (d) => y(d[1]))
      .attr("height", (d) => y(d[0]) - y(d[1]));

    
    svg
      .append("g")
      .attr("transform", `translate(0,${height - margin.bottom})`)
      .call(d3.axisBottom(x))
      .selectAll("text")
      .attr("transform", "rotate(-40)")
      .style("text-anchor", "end");

    
    svg
      .append("g")
      .attr("transform", `translate(${margin.left},0)`)
      .call(d3.axisLeft(y));

    
    const legend = svg
      .append("g")
      .attr(
        "transform",
        `translate(${width - margin.right - 120},${margin.top})`
      );

    keys.forEach((key, i) => {
      const g = legend.append("g").attr("transform", `translate(0,${i * 20})`);

      g.append("rect").attr("width", 12).attr("height", 12).attr("fill", color(key));

      g.append("text")
        .attr("x", 20)
        .attr("y", 10)
        .text(key.charAt(0).toUpperCase() + key.slice(1))
        .style("font-size", "12px");
    });
  }, [data]);

  return (
    <div ref={wrapperRef} className="w-full overflow-x-auto">
      <svg ref={svgRef}></svg>
    </div>
  );
};

export default StackedBar;
