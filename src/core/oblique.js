// Image axes are east and south. The two strips are approximate apparent
// widths, not matched survey points. Treat the result as a sensitivity model.
export const relief={east:296-283,south:354-338,referenceHeight:18.5}
export function correction(height){
 const f=height/relief.referenceHeight
 return [relief.east*f,relief.south*f]
}
export function groundEstimate({name,boundsPx,floors}){
 const height=name==='信義樓'?15.41:floors*3.7
 const [dx,dy]=correction(height)
 const [l,t,r,b]=boundsPx
 const east=name==='雁翔樓'?283:r
 return {name,height,dx,dy,ground:[l+dx,t+dy,east+dx,b+dy]}
}
// Retain measured gallery stations. Only the western edge has a shared
// court-side reference. Never use the roof displacement for a basement.
export function westEdge(record){
 return groundEstimate(record).ground[0]
}
