import assert from 'node:assert/strict'
import {BoxGeometry,InstancedMesh,Matrix4,Vector3} from 'three'
import {campusRegions} from '../src/core/regions.js'
const index=campusRegions([['西棟',-5,-5,5,5]],x=>x,z=>z)
const mesh=new InstancedMesh(new BoxGeometry(),undefined,3)
mesh.setMatrixAt(0,new Matrix4().makeScale(40,1,1))
mesh.setMatrixAt(1,new Matrix4().makeTranslation(0,4,0))
mesh.setMatrixAt(2,new Matrix4().makeTranslation(24,-3,0))
const layer=index.register(mesh)
assert.equal(index.regions.size,3)
assert.deepEqual(layer.cells.flatMap(c=>c.indices),[0,1,2])
assert.ok(layer.cells[0].region.box.containsPoint(new Vector3(-20,0,0)))
assert.equal(layer.cells[1].region.name,'西棟')
assert.equal(layer.cells[2].region.band,-1)
