import React, {useRef, useEffect, useState} from 'react'
import { sankey, sankeyLinkHorizontal } from 'd3-sankey'
import * as d3 from 'd3'

const data = {
  nodes: [
    {id: 'raw', name:'Raw Municipal Water'},
    {id: 'ro', name:'Reverse Osmosis'},
    {id: 'edi', name:'Electrodeionization'},
    {id: 'uvo', name:'UV Carbon Oxidation'},
    {id: 'filter', name:'Sub-Micron Filtration'},
    {id: 'upw', name:'Final Ultrapure Water'}
  ],
  links: [
    {source:'raw', target:'ro', value:100},
    {source:'ro', target:'edi', value:78},
    {source:'edi', target:'uvo', value:72},
    {source:'uvo', target:'filter', value:70},
    {source:'filter', target:'upw', value:68}
  ]
}

function WaterPurificationFlow({width=900, height=320}){
  const ref = useRef(null)
  const [tooltip, setTooltip] = useState({show:false, x:0, y:0, html:''})

  useEffect(()=>{
    const svg = d3.select(ref.current)
    svg.selectAll('*').remove()

    const sankeyGen = sankey()
      .nodeId(d=>d.id)
      .nodeWidth(18)
      .nodePadding(18)
      .extent([[1,1],[width-1,height-1]])

    const graph = sankeyGen({nodes: data.nodes.map(d=>Object.assign({},d)), links: data.links.map(d=>Object.assign({},d))})

    // defs for glow
    const defs = svg.append('defs')
    const filter = defs.append('filter').attr('id','glow')
    filter.append('feGaussianBlur').attr('stdDeviation',6).attr('result','coloredBlur')
    const feMerge = filter.append('feMerge')
    feMerge.append('feMergeNode').attr('in','coloredBlur')
    feMerge.append('feMergeNode').attr('in','SourceGraphic')

    // draw links
    const link = svg.append('g')
      .attr('fill','none')
      .attr('stroke','#00b7ff')
      .attr('stroke-opacity',0.9)
      .selectAll('path')
      .data(graph.links)
      .join('path')
      .attr('d', sankeyLinkHorizontal())
      .attr('stroke-width', d=>Math.max(2, d.width))
      .attr('filter','url(#glow)')
      .attr('stroke-linecap','round')
      .attr('class','sankey-link')
      .on('mouseenter', (e,d)=>{
        const pctLoss = computeLoss(d)
        setTooltip({show:true, x:e.clientX+12, y:e.clientY+6, html:`<b>${d.source.name} → ${d.target.name}</b><br/>Volume: ${d.value} ML<br/>${pctLoss}`})
      })
      .on('mousemove',(e)=> setTooltip(t=>({...t, x:e.clientX+12, y:e.clientY+6})))
      .on('mouseleave', ()=> setTooltip({show:false,x:0,y:0,html:''}))

    // animate stroke dash
    link.each(function(d,i){
      const path = d3.select(this)
      const total = this.getTotalLength()
      path.attr('stroke-dasharray', total + ' ' + total)
          .attr('stroke-dashoffset', total)
          .transition().duration(900 + i*200).ease(d3.easeCubicOut)
          .attr('stroke-dashoffset', 0)
    })

    // draw nodes
    const node = svg.append('g')
      .selectAll('g')
      .data(graph.nodes)
      .join('g')
      .attr('transform', d=>`translate(${d.x0},${d.y0})`)

    node.append('rect')
      .attr('height', d=>Math.max(8, d.y1 - d.y0))
      .attr('width', d=>d.x1 - d.x0)
      .attr('rx',6)
      .attr('fill','#061826')
      .attr('stroke','#00b7ff')
      .attr('stroke-width',1.5)
      .attr('filter','url(#glow)')
      .on('mouseenter',(e,d)=> setTooltip({show:true,x:e.clientX+12,y:e.clientY+6,html:`<b>${d.name}</b><br/>Volume in: ${d.value || ''} ML`}))
      .on('mouseleave', ()=> setTooltip({show:false,x:0,y:0,html:''}))

    node.append('text')
      .attr('x', d=> d.x0 < width/2 ? -10 : (d.x1-d.x0)+10)
      .attr('y', d=> (d.y1-d.y0)/2)
      .attr('dy','0.35em')
      .attr('text-anchor', d=> d.x0 < width/2 ? 'end' : 'start')
      .text(d=>d.name)
      .attr('fill','#e6f7ff')
      .style('font-size','12px')

    // link labels (volume)
    svg.append('g').selectAll('text').data(graph.links).join('text')
      .attr('x', d=> (d.source.x1 + d.target.x0)/2 )
      .attr('y', d=> (d.y0 + d.y1)/2 )
      .text(d=>`${d.value} ML`)
      .attr('fill','#00ffcc')
      .attr('font-size','11px')
      .attr('text-anchor','middle')

    // annotations
    svg.append('text').attr('x',30).attr('y',20).text('20–25% volumetric loss').attr('fill','#7efea0').attr('font-size','12px')
    svg.append('text').attr('x',width/2-30).attr('y',20).text('90% recovery').attr('fill','#7efea0').attr('font-size','12px')
    svg.append('text').attr('x',width-180).attr('y',20).text('18.2 MΩ·cm purity').attr('fill','#7efea0').attr('font-size','12px')

    function computeLoss(link){
      // simplistic percent label
      if(link.source.id === 'ro') return '20–25% volumetric loss'
      return ''
    }

  },[width,height])

  return (
    <div className="sankey-card chart-card glass" style={{padding:8}}>
      <h4>Water Purification Process</h4>
      <svg ref={ref} width={width} height={height} style={{background:'linear-gradient(180deg,#031826, #001018)', borderRadius:10}}/>
      {tooltip.show && (
        <div className="sankey-tooltip" style={{left:tooltip.x, top:tooltip.y}} dangerouslySetInnerHTML={{__html:tooltip.html}} />
      )}
    </div>
  )
}

export default React.memo(WaterPurificationFlow)
