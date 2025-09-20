import React, { useRef, useEffect } from "react";
import * as d3 from "d3";

const PieChart = ({ data }) => {
  const svgRef = useRef();

  useEffect(() => {
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const width = 400, height = 400, radius = Math.min(width, height) / 2;

    const color = d3.scaleOrdinal(d3.schemeCategory10);

    const pie = d3.pie().value((d) => d.relevance || 0);
    const arc = d3.arc().innerRadius(0).outerRadius(radius);

    const pieData = pie(data);

    const g = svg
      .attr("width", width)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${width / 2},${height / 2})`);

    const tooltip = d3
      .select("body")
      .append("div")
      .attr("class", "bg-white p-2 border rounded shadow-lg absolute pointer-events-none opacity-0")
      .style("font-size", "12px");

    g.selectAll("path")
      .data(pieData)
      .join("path")
      .attr("fill", (d, i) => color(i))
      .attr("d", arc)
      .on("mouseover", (event, d) => {
        tooltip
          .html(`<strong>PESTLE:</strong> ${d.data.pestle}<br/><strong>Relevance:</strong> ${d.data.relevance}`)
          .transition()
          .duration(200)
          .style("opacity", 1);
      })
      .on("mousemove", (event) =>
        tooltip
          .style("left", event.pageX + 10 + "px")
          .style("top", event.pageY - 30 + "px")
      )
      .on("mouseleave", () => tooltip.transition().duration(200).style("opacity", 0))
      .transition()
      .duration(1000)
      .attrTween("d", function (d) {
        const i = d3.interpolate({ startAngle: 0, endAngle: 0 }, d);
        return (t) => arc(i(t));
      });
  }, [data]);

  return <svg ref={svgRef}></svg>;
};

export default PieChart;
