import React, { useRef, useEffect } from "react";
import * as d3 from "d3";

const BarChart = ({ data }) => {
  const svgRef = useRef();
  const wrapperRef = useRef();

  useEffect(() => {
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove(); 

    const wrapper = wrapperRef.current;
    const width = wrapper.clientWidth; 
    const height = 400;
    const margin = { top: 20, right: 30, bottom: 60, left: 60 };

    svg.attr("width", width).attr("height", height);

    
    const x = d3
      .scaleBand()
      .domain(data.map((d) => d.topic))
      .range([margin.left, width - margin.right])
      .padding(0.4); 

    const y = d3
      .scaleLinear()
      .domain([0, d3.max(data, (d) => d.intensity || 0)])
      .nice()
      .range([height - margin.bottom, margin.top]);

   
    const tooltip = d3
      .select("body")
      .append("div")
      .style("position", "absolute")
      .style("background", "#fff")
      .style("padding", "5px 10px")
      .style("border", "1px solid #ccc")
      .style("border-radius", "5px")
      .style("pointer-events", "none")
      .style("opacity", 0);

    
    svg
      .selectAll("rect")
      .data(data)
      .join("rect")
      .attr("x", (d) => x(d.topic))
      .attr("y", y(0))
      .attr("width", x.bandwidth())
      .attr("height", 0)
      .attr("fill", "#3b82f6")
      .on("mouseover", (event, d) => {
        tooltip
          .html(
            `<strong>Topic:</strong> ${d.topic}<br/>
             <strong>Intensity:</strong> ${d.intensity}<br/>
             <strong>Country:</strong> ${d.country}`
          )
          .style("opacity", 1);
      })
      .on("mousemove", (event) =>
        tooltip
          .style("left", event.pageX + 10 + "px")
          .style("top", event.pageY - 30 + "px")
      )
      .on("mouseleave", () => tooltip.style("opacity", 0))
      .transition()
      .duration(1000)
      .attr("y", (d) => y(d.intensity || 0))
      .attr("height", (d) => y(0) - y(d.intensity || 0));

   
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
  }, [data]);

  return (
    <div ref={wrapperRef} className="w-full h-[400px] overflow-x-auto">
      <svg ref={svgRef}></svg>
    </div>
  );
};

export default BarChart;
