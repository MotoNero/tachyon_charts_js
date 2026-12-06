(function(){var e=class extends Error{constructor(e=`The render device was lost.`){super(e),this.name=`DeviceLostError`}};function t(e){return((e.a&255)<<24|(e.b&255)<<16|(e.g&255)<<8|e.r&255)>>>0}let n=/* @__PURE__ */ new WeakMap;function r(e){let t=n.get(e.buffer);return t||(t=new Uint32Array(e.buffer,0,Math.floor(e.buffer.byteLength/4)),n.set(e.buffer,t)),t}let i={vertex:1,uniform:2,storage:4},a={createBuffer:1,writeBuffer:2,disposeBuffer:3,createTexture:4,writeTexture:5,writeTextureRow:6,disposeTexture:7,createSurfaceTarget:8,createOffscreenTarget:9,resizeTarget:10,disposeTarget:11,beginFrame:12,clear:13,fillRectangle:14,fillLinearGradient:15,fillTriangle:16,fillMesh:17,drawTextPlaceholder:18,drawPolyline:19,drawMarkers:20,drawGlyphs:21,drawImage:22,drawRaster:23,setQuarterTurn:24,submit:25,disposeFrame:26,readPixels:27,whenIdle:28,simulateLoss:29,dispose:30},o=globalThis.performance??Date;var s=class{device;send;buffers=/* @__PURE__ */ new Map;textures=/* @__PURE__ */ new Map;targets=/* @__PURE__ */ new Map;frames=/* @__PURE__ */ new Map;ops=/* @__PURE__ */ new Float64Array;arena=/* @__PURE__ */ new Uint8Array;objects=[];at=0;constructor(e,t){this.device=e,this.send=t}run(e){for(this.ops=e.ops,this.arena=e.arena,this.objects=e.objects,this.at=0;this.at<this.ops.length;)this.step(this.num())}num(){return this.ops[this.at++]??0}object(){return this.objects[this.num()]}rect(){return{x:this.num(),y:this.num(),width:this.num(),height:this.num()}}color(){return{r:this.num(),g:this.num(),b:this.num(),a:this.num()}}bytes(){let e=this.num(),t=this.num(),n=this.num();return e<0?new Uint8Array(this.arena.buffer,this.arena.byteOffset+t,n):new Uint8Array(this.objects[e],t,n)}floats(){let e=this.bytes();return new Float32Array(e.buffer,e.byteOffset,e.byteLength/4)}frame(){let e=this.frames.get(this.num());if(!e)throw Error(`The batch refers to a frame that is not open.`);return e}buffer(){let e=this.buffers.get(this.num());if(!e)throw Error(`The batch refers to a buffer that does not exist.`);return e}texture(){let e=this.textures.get(this.num());if(!e)throw Error(`The batch refers to a texture that does not exist.`);return e}target(){let e=this.targets.get(this.num());if(!e)throw Error(`The batch refers to a target that does not exist.`);return e}size(){return{width:this.num(),height:this.num()}}step(e){switch(e){case a.createBuffer:{let e=this.num();this.buffers.set(e,this.device.createBuffer({sizeInBytes:this.num(),usage:this.num()}));break}case a.writeBuffer:{let e=this.buffer(),t=this.num();e.write(t,this.bytes());break}case a.disposeBuffer:{let e=this.num();this.buffers.get(e)?.dispose(),this.buffers.delete(e);break}case a.createTexture:{let e=this.num(),t=this.size();this.textures.set(e,this.device.createTexture({size:t,format:this.object()}));break}case a.writeTexture:this.texture().write(this.bytes());break;case a.writeTextureRow:{let e=this.texture(),t=this.num();e.writeRow(t,this.bytes());break}case a.disposeTexture:{let e=this.num();this.textures.get(e)?.dispose(),this.textures.delete(e);break}case a.createSurfaceTarget:{let e=this.num(),t=this.size(),n=this.num();this.targets.set(e,this.device.createSurfaceTarget({kind:`canvas`,canvas:this.object()},t,n));break}case a.createOffscreenTarget:{let e=this.num(),t=this.size();this.targets.set(e,this.device.createOffscreenTarget(t,this.num()));break}case a.resizeTarget:{let e=this.target(),t=this.size();e.resize(t,this.num());break}case a.disposeTarget:{let e=this.num();this.targets.get(e)?.dispose(),this.targets.delete(e);break}case a.beginFrame:{let e=this.num();this.frames.set(e,this.device.beginFrame(this.target()));break}default:this.drawStep(e)}}drawStep(e){switch(e){case a.clear:this.frame().clear(this.color());break;case a.fillRectangle:this.frame().fillRectangle(this.rect(),this.color());break;case a.fillLinearGradient:this.frame().fillLinearGradient(this.rect(),this.color(),this.color(),this.num()!==0);break;case a.fillTriangle:this.frame().fillTriangle(this.num(),this.num(),this.num(),this.num(),this.num(),this.num(),this.color());break;case a.fillMesh:{let e=this.frame(),t=this.floats(),n=this.num(),r=this.num()!==0,i=this.rect();e.fillMesh(t,n,r?i:void 0);break}case a.drawTextPlaceholder:this.frame().drawTextPlaceholder(this.rect(),this.color());break;case a.drawPolyline:this.frame().drawPolyline(this.buffer(),this.num(),this.num(),this.object());break;case a.drawMarkers:this.frame().drawMarkers(this.buffer(),this.num(),this.num(),this.object());break;case a.drawGlyphs:this.frame().drawGlyphs(this.texture(),this.floats(),this.num());break;case a.drawImage:this.frame().drawImage(this.texture(),this.rect());break;case a.drawRaster:this.frame().drawRaster(this.texture(),this.texture(),this.rect(),this.object());break;case a.setQuarterTurn:{let e=this.frame(),t=this.num();e.setQuarterTurn(Number.isNaN(t)?void 0:t);break}case a.submit:this.frame().submit();break;case a.disposeFrame:{let e=this.num();this.frames.get(e)?.dispose(),this.frames.delete(e);break}default:this.requestStep(e)}}requestStep(e){switch(e){case a.readPixels:{let e=this.target(),t=this.num();e.readPixels().then(e=>{this.send({type:`pixels`,request:t,pixels:e},[e.buffer])});break}case a.whenIdle:{let e=this.num();this.device.whenIdle().then(()=>{this.send({type:`idle`,request:e})});break}case a.simulateLoss:this.device.simulateLoss();break;case a.dispose:this.dispose();break;default:throw Error(`Unknown render operation ${String(e)}.`)}}dispose(){for(let e of this.frames.values())e.dispose();for(let e of this.targets.values())e.dispose();for(let e of this.textures.values())e.dispose();for(let e of this.buffers.values())e.dispose();this.frames.clear(),this.targets.clear(),this.textures.clear(),this.buffers.clear(),this.device.dispose()}};function c(e,t){let n,r,i=(t,n=[])=>{e.postMessage(t,n)};e.addEventListener(`message`,e=>{let a=e.data;if(a.type===`init`)t().then(e=>{e?(r=e,n=new s(e,i),e.onLost(e=>{i({type:`lost`,reason:e})}),i({type:`ready`,capabilities:{...e.capabilities}})):i({type:`unavailable`,reason:`The worker has no device to draw with.`})},e=>{i({type:`unavailable`,reason:String(e)})});else if(a.type===`batch`&&n&&r){let e=a,t=o.now();try{n.run(e)}catch(e){i({type:`error`,message:e instanceof Error?e.message:String(e)})}i({type:`done`,frames:e.frames,drawCalls:r.drawCallCount,uploadedBytes:r.uploadedByteCount,milliseconds:o.now()-t})}}),e.start?.()}let l={color:{operation:`add`,srcFactor:`src-alpha`,dstFactor:`one-minus-src-alpha`},alpha:{operation:`add`,srcFactor:`one`,dstFactor:`one-minus-src-alpha`}},u={operation:`max`,srcFactor:`one`,dstFactor:`one`},d={color:u,alpha:u};var f=class{gpu;uniformLayout;textureLayout;layout;textLayout;valuesLayout;rasterLayout;rasterShader;imageShader;textShader;flatShader;polylineShader;markerShader;byFormat=/* @__PURE__ */ new Map;constructor(e){this.gpu=e,this.uniformLayout=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:`uniform`,hasDynamicOffset:!0,minBindingSize:144}}]}),this.layout=e.createPipelineLayout({bindGroupLayouts:[this.uniformLayout]}),this.textureLayout=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`float`,viewDimension:`2d`}}]}),this.textLayout=e.createPipelineLayout({bindGroupLayouts:[this.uniformLayout,this.textureLayout]}),this.valuesLayout=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`unfilterable-float`,viewDimension:`2d`}}]}),this.rasterLayout=e.createPipelineLayout({bindGroupLayouts:[this.uniformLayout,this.valuesLayout,this.textureLayout]}),this.rasterShader=e.createShaderModule({label:`raster.wgsl`,code:`// A texture of values on a rectangle, colored by a table. Changing the colors only needs another table.
// textureLoad picks the nearest texel, like the Skia backend, so that both show the same pixels.

struct Params {
    target_size: vec2f,
    is_interpolated: f32,
    // x: 0 nearest, 1 mean, 2 maximum.
    reduction: vec4f,
    scale: vec2f,
    offset: vec2f,
    is_log: f32,
    row_shift: u32,
    value_min: f32,
    value_max: f32,
    section_origin: vec2f,
    section_size: vec2f,
    missing_color: vec4f,
    // A negative alpha stands for the end of the table.
    below_color: vec4f,
    above_color: vec4f,
    turn: vec4f,
}

@group(0) @binding(0) var<uniform> params: Params;

// A quarter turn clockwise for a chart whose X axis runs down: (x, y) lands at (sum - y, x).
fn turned(point: vec2f) -> vec2f {
    if (params.turn.x > 0.5) {
        return vec2f(params.turn.y - point.y, point.x);
    }

    return point;
}
@group(1) @binding(0) var values: texture_2d<f32>;
@group(2) @binding(0) var colormap: texture_2d<f32>;

struct VertexOutput {
    @builtin(position) position: vec4f,
    @location(0) section: vec2f,
}

@vertex
fn vs_main(@builtin(vertex_index) vertex_index: u32) -> VertexOutput {
    var corners = array<vec2f, 6>(
        vec2f(0.0, 0.0), vec2f(1.0, 0.0), vec2f(1.0, 1.0),
        vec2f(0.0, 0.0), vec2f(1.0, 1.0), vec2f(0.0, 1.0),
    );

    let corner = corners[vertex_index];
    let position = params.offset + params.scale * corner;
    let ndc = turned(position) / params.target_size * 2.0 - 1.0;

    var output: VertexOutput;
    output.position = vec4f(ndc.x, -ndc.y, 0.0, 1.0);
    output.section = params.section_origin + params.section_size * corner;
    return output;
}

fn table_color(position: f32) -> vec4f {
    let last = i32(textureDimensions(colormap).x) - 1;
    let index = clamp(i32(floor(position * f32(last) + 0.5)), 0, last);
    return textureLoad(colormap, vec2i(index, 0), 0);
}

fn load_value(position: vec2i, size: vec2i) -> f32 {
    var texel = clamp(position, vec2i(0), size - 1);
    texel.y = i32((u32(texel.y) + params.row_shift) % u32(size.y));
    return textureLoad(values, texel, 0).r;
}

// A comparison could be optimized away, because shaders may assume that there is no NaN.
fn is_nan(value: f32) -> bool {
    return (bitcast<u32>(value) & 0x7fffffffu) > 0x7f800000u;
}

// Reads up to this many texels per direction, spread over the pixel.
const max_samples = 8;

fn reduce_value(section: vec2f, size: vec2i) -> f32 {
    let footprint = abs(params.section_size) * vec2f(size) / params.scale;
    let samples = clamp(vec2i(ceil(footprint)), vec2i(1), vec2i(max_samples));
    let start = section * vec2f(size) - footprint * 0.5;
    let spacing = footprint / vec2f(samples);
    var sum = 0.0;
    var highest = 0.0;
    var found = 0;
    for (var y = 0; y < samples.y; y++) {
        for (var x = 0; x < samples.x; x++) {
            let position = start + (vec2f(f32(x), f32(y)) + 0.5) * spacing;
            let value = load_value(vec2i(floor(position)), size);
            if !is_nan(value) {
                highest = select(max(highest, value), value, found == 0);
                sum += value;
                found += 1;
            }
        }
    }

    if found == 0 {
        var nan_bits = 0x7fc00000u;
        return bitcast<f32>(nan_bits);
    }

    return select(sum / f32(found), highest, params.reduction.x > 1.5);
}

@fragment
fn fs_main(input: VertexOutput) -> @location(0) vec4f {
    let size = vec2i(textureDimensions(values));
    var value = 0.0;
    if params.is_interpolated > 0.5 {
        let position = input.section * vec2f(size) - 0.5;
        let cell = vec2i(floor(position));
        let part = position - floor(position);
        let a = load_value(cell, size);
        let b = load_value(cell + vec2i(1, 0), size);
        let c = load_value(cell + vec2i(0, 1), size);
        let d = load_value(cell + vec2i(1, 1), size);
        if is_nan(a) || is_nan(b) || is_nan(c) || is_nan(d) {
            return params.missing_color;
        }

        value = mix(mix(a, b, part.x), mix(c, d, part.x), part.y);
    } else {
        value = select(load_value(vec2i(floor(input.section * vec2f(size))), size), reduce_value(input.section, size), params.reduction.x > 0.5);
        if is_nan(value) {
            return params.missing_color;
        }
    }

    if value < params.value_min || (params.is_log > 0.5 && value <= 0.0) {
        return select(table_color(0.0), params.below_color, params.below_color.a >= 0.0);
    }

    if value > params.value_max {
        return select(table_color(1.0), params.above_color, params.above_color.a >= 0.0);
    }

    var position = (value - params.value_min) / (params.value_max - params.value_min);
    if params.is_log > 0.5 {
        position = log(value / params.value_min) / log(params.value_max / params.value_min);
    }

    return table_color(position);
}
`}),this.imageShader=e.createShaderModule({label:`image.wgsl`,code:`// A texture on a rectangle. The rectangle comes from the uniforms, so that no vertex buffer is needed.
// textureLoad picks the nearest texel, like the Skia backend, so that both show the same pixels.

struct Params {
    target_size: vec2f,
    width: f32,
    color: vec4f,
    scale: vec2f,
    offset: vec2f,
    // The fields of the other pipelines in between; the layout is shared.
    unused_a: vec4f,
    unused_b: vec4f,
    unused_c: vec4f,
    unused_d: vec4f,
    unused_e: vec4f,
    turn: vec4f,
}

@group(0) @binding(0) var<uniform> params: Params;

// A quarter turn clockwise for a chart whose X axis runs down: (x, y) lands at (sum - y, x).
fn turned(point: vec2f) -> vec2f {
    if (params.turn.x > 0.5) {
        return vec2f(params.turn.y - point.y, point.x);
    }

    return point;
}
@group(1) @binding(0) var image: texture_2d<f32>;

struct VertexOutput {
    @builtin(position) position: vec4f,
    @location(0) uv: vec2f,
}

@vertex
fn vs_main(@builtin(vertex_index) vertex_index: u32) -> VertexOutput {
    var corners = array<vec2f, 6>(
        vec2f(0.0, 0.0), vec2f(1.0, 0.0), vec2f(1.0, 1.0),
        vec2f(0.0, 0.0), vec2f(1.0, 1.0), vec2f(0.0, 1.0),
    );

    let corner = corners[vertex_index];
    let position = params.offset + params.scale * corner;
    let ndc = turned(position) / params.target_size * 2.0 - 1.0;

    var output: VertexOutput;
    output.position = vec4f(ndc.x, -ndc.y, 0.0, 1.0);
    output.uv = corner;
    return output;
}

@fragment
fn fs_main(input: VertexOutput) -> @location(0) vec4f {
    let size = vec2i(textureDimensions(image));
    let texel = clamp(vec2i(input.uv * vec2f(size)), vec2i(0), size - 1);
    return textureLoad(image, texel, 0);
}
`}),this.textShader=e.createShaderModule({label:`text.wgsl`,code:`// Instanced glyph quads, sampled from a multi-channel signed distance field. The median of the
// channels restores sharp corners that a single distance channel would round off.

struct Params {
    target_size: vec2f,
    width: f32,
    color: vec4f,
}

@group(0) @binding(0) var<uniform> params: Params;
@group(1) @binding(0) var atlas: texture_2d<f32>;

struct VertexOutput {
    @builtin(position) position: vec4f,
    @location(0) uv: vec2f,
    @location(1) color: vec4f,
    @location(2) @interpolate(flat) distance_scale: f32,
}

@vertex
fn vs_main(
    @builtin(vertex_index) vertex_index: u32,
    @location(0) glyph_position: vec2f,
    @location(1) glyph_size: vec2f,
    @location(2) uv_min: vec2f,
    @location(3) uv_max: vec2f,
    @location(4) color: vec4f,
    @location(5) distance_scale: f32,
    @location(6) rotation: f32,
    @location(7) pivot: vec2f,
) -> VertexOutput {
    var corners = array<vec2f, 6>(
        vec2f(0.0, 0.0), vec2f(1.0, 0.0), vec2f(1.0, 1.0),
        vec2f(0.0, 0.0), vec2f(1.0, 1.0), vec2f(0.0, 1.0),
    );

    let corner = corners[vertex_index];
    let offset = glyph_position + glyph_size * corner - pivot;
    let turn = vec2f(cos(rotation), sin(rotation));
    let position = pivot + vec2f(offset.x * turn.x - offset.y * turn.y, offset.x * turn.y + offset.y * turn.x);
    let ndc = position / params.target_size * 2.0 - 1.0;

    var output: VertexOutput;
    output.position = vec4f(ndc.x, -ndc.y, 0.0, 1.0);
    output.uv = uv_min + (uv_max - uv_min) * corner;
    output.color = color;
    output.distance_scale = distance_scale;
    return output;
}

fn median(a: f32, b: f32, c: f32) -> f32 {
    return max(min(a, b), min(max(a, b), c));
}

// Bilinear in the shader: hardware filters differ in precision and the field amplifies every difference.
fn sample_atlas(uv: vec2f) -> vec3f {
    let size = vec2i(textureDimensions(atlas));
    let position = uv * vec2f(size) - 0.5;
    let base = clamp(vec2i(floor(position)), vec2i(0), size - 1);
    let next = min(base + 1, size - 1);
    let weight = clamp(position - vec2f(base), vec2f(0.0), vec2f(1.0));

    let upper = mix(
        textureLoad(atlas, base, 0).rgb,
        textureLoad(atlas, vec2i(next.x, base.y), 0).rgb,
        weight.x);
    let lower = mix(
        textureLoad(atlas, vec2i(base.x, next.y), 0).rgb,
        textureLoad(atlas, next, 0).rgb,
        weight.x);
    return mix(upper, lower, weight.y);
}

// Small text gets slightly stronger strokes: a stroke of one pixel or less that falls between two pixels would
// otherwise show as two faint columns. The em size in pixels is the distance scale times 40 / (2 * 4), the em size
// and range of the field. The same rule is in the glyph rasterizer of the software renderer.
fn embolden(distance_scale: f32) -> f32 {
    let em_pixels = distance_scale * 5.0;
    return clamp((16.0 - em_pixels) / 8.0, 0.0, 1.0) * 0.15;
}

@fragment
fn fs_main(input: VertexOutput) -> @location(0) vec4f {
    let distance = sample_atlas(input.uv);
    let signed_distance = median(distance.r, distance.g, distance.b) - 0.5;
    let coverage = clamp(signed_distance * input.distance_scale + 0.5 + embolden(input.distance_scale), 0.0, 1.0);
    return vec4f(input.color.rgb, input.color.a * coverage);
}
`}),this.flatShader=e.createShaderModule({label:`flat.wgsl`,code:`// Solid triangles with per-vertex color. Positions are pixels relative to the top left of the target.

struct Params {
    target_size: vec2f,
    width: f32,
    color: vec4f,
}

@group(0) @binding(0) var<uniform> params: Params;

struct VertexOutput {
    @builtin(position) position: vec4f,
    @location(0) color: vec4f,
}

@vertex
fn vs_main(@location(0) position: vec2f, @location(1) color: vec4f) -> VertexOutput {
    var output: VertexOutput;
    let ndc = position / params.target_size * 2.0 - 1.0;
    output.position = vec4f(ndc.x, -ndc.y, 0.0, 1.0);
    output.color = color;
    return output;
}

@fragment
fn fs_main(input: VertexOutput) -> @location(0) vec4f {
    return input.color;
}
`}),this.polylineShader=e.createShaderModule({label:`polyline.wgsl`,code:`// One instanced quad per line segment. The fragment shader computes the distance to the segment,
// which gives analytic anti-aliasing and round joins and caps without MSAA.

struct Params {
    target_size: vec2f,
    width: f32,
    color: vec4f,
    scale: vec2f,
    offset: vec2f,
    glow_radius: f32,
    glow_intensity: f32,
    // The fields of the other pipelines in between; the layout is shared.
    unused_a: vec4f,
    unused_b: vec4f,
    unused_c: vec4f,
    unused_d: vec4f,
    turn: vec4f,
}

@group(0) @binding(0) var<uniform> params: Params;

// A quarter turn clockwise for a chart whose X axis runs down: (x, y) lands at (sum - y, x).
fn turned(point: vec2f) -> vec2f {
    if (params.turn.x > 0.5) {
        return vec2f(params.turn.y - point.y, point.x);
    }

    return point;
}

struct VertexOutput {
    @builtin(position) position: vec4f,
    // Position in the segment frame: x along the segment from its start, y across it.
    @location(0) local: vec2f,
    @location(1) @interpolate(flat) segment_length: f32,
}

// Lines below one pixel render one pixel wide with reduced coverage.
fn half_width() -> f32 {
    return max(params.width, 1.0) * 0.5;
}

@vertex
fn vs_main(
    @builtin(vertex_index) vertex_index: u32,
    @location(0) start: vec2f,
    @location(1) end: vec2f,
) -> VertexOutput {
    var corners = array<vec2f, 6>(
        vec2f(0.0, -1.0), vec2f(1.0, -1.0), vec2f(1.0, 1.0),
        vec2f(0.0, -1.0), vec2f(1.0, 1.0), vec2f(0.0, 1.0),
    );

    // A gap point interrupts the line. All corners collapse, so the quad covers nothing.
    if (start.x >= 1e30 || end.x >= 1e30) {
        var hidden: VertexOutput;
        hidden.position = vec4f(0.0, 0.0, 0.0, 1.0);
        hidden.local = vec2f(0.0);
        hidden.segment_length = 0.0;
        return hidden;
    }

    let first = start * params.scale + params.offset;
    let segment = (end - start) * params.scale;
    let segment_length = length(segment);
    let direction = select(vec2f(1.0, 0.0), segment / segment_length, segment_length > 0.0);
    let normal = vec2f(-direction.y, direction.x);

    // One extra pixel leaves room for the anti-aliased edge and the round caps.
    let extent = half_width() + 1.0 + params.glow_radius;
    let corner = corners[vertex_index];
    let along = corner.x * (segment_length + 2.0 * extent) - extent;
    let across = corner.y * extent;

    let position = first + direction * along + normal * across;
    let ndc = turned(position) / params.target_size * 2.0 - 1.0;

    var output: VertexOutput;
    output.position = vec4f(ndc.x, -ndc.y, 0.0, 1.0);
    output.local = vec2f(along, across);
    output.segment_length = segment_length;
    return output;
}

fn segment_distance(input: VertexOutput) -> f32 {
    let nearest = clamp(input.local.x, 0.0, input.segment_length);
    return length(vec2f(input.local.x - nearest, input.local.y));
}

// Drawn with a maximum blend: neighboring segments overlap, and their glow must not add up.
@fragment
fn fs_glow(input: VertexOutput) -> @location(0) vec4f {
    let reach = segment_distance(input) / params.glow_radius;
    let alpha = params.color.a * params.glow_intensity * exp(-2.0 * reach * reach);
    return vec4f(params.color.rgb * alpha, alpha);
}

@fragment
fn fs_main(input: VertexOutput) -> @location(0) vec4f {
    let distance = segment_distance(input);
    let coverage = clamp(half_width() + 0.5 - distance, 0.0, 1.0) * min(params.width, 1.0);
    return vec4f(params.color.rgb, params.color.a * coverage);
}
`}),this.markerShader=e.createShaderModule({label:`marker.wgsl`,code:`// One instanced quad per scatter point. Shapes and their inward borders are analytic signed
// distance fields, so their edges stay smooth without MSAA.

struct Params {
    target_size: vec2f,
    border_width: f32,
    border_color: vec4f,
    scale: vec2f,
    offset: vec2f,
    size_scale: f32,
    shape: u32,
    // The fields of the other pipelines in between; the layout is shared.
    unused_a: vec4f,
    unused_b: vec4f,
    unused_c: vec4f,
    unused_d: vec4f,
    turn: vec4f,
}

@group(0) @binding(0) var<uniform> params: Params;

// A quarter turn clockwise for a chart whose X axis runs down: (x, y) lands at (sum - y, x).
fn turned(point: vec2f) -> vec2f {
    if (params.turn.x > 0.5) {
        return vec2f(params.turn.y - point.y, point.x);
    }

    return point;
}

struct VertexOutput {
    @builtin(position) position: vec4f,
    @location(0) local: vec2f,
    @location(1) color: vec4f,
    @location(2) @interpolate(flat) half_size: f32,
}

@vertex
fn vs_main(
    @builtin(vertex_index) vertex_index: u32,
    @location(0) marker_position: vec2f,
    @location(1) marker_size: f32,
    @location(2) color: vec4f,
) -> VertexOutput {
    var corners = array<vec2f, 6>(
        vec2f(-1.0, -1.0), vec2f(1.0, -1.0), vec2f(1.0, 1.0),
        vec2f(-1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, 1.0),
    );

    let half_size = marker_size * params.size_scale * 0.5;
    let local = corners[vertex_index];
    let pixel = marker_position * params.scale + params.offset + local * (half_size + 1.0);
    let ndc = turned(pixel) / params.target_size * 2.0 - 1.0;

    var output: VertexOutput;
    output.position = vec4f(ndc.x, -ndc.y, 0.0, 1.0);
    output.local = local * (1.0 + 1.0 / max(half_size, 0.001));
    output.color = color;
    output.half_size = half_size;
    return output;
}

fn box_distance(point: vec2f, half_extent: vec2f) -> f32 {
    let delta = abs(point) - half_extent;
    return length(max(delta, vec2f(0.0))) + min(max(delta.x, delta.y), 0.0);
}

fn plus_distance(point: vec2f) -> f32 {
    return min(box_distance(point, vec2f(0.34, 1.0)), box_distance(point, vec2f(1.0, 0.34)));
}

fn triangle_distance(value: vec2f) -> f32 {
    let root_three = 1.7320508;
    var point = vec2f(abs(value.x) - 1.0, value.y + 0.57735027);
    if (point.x + root_three * point.y > 0.0) {
        point = vec2f(point.x - root_three * point.y, -root_three * point.x - point.y) * 0.5;
    }
    point.x = point.x - clamp(point.x, -2.0, 0.0);
    return -length(point) * sign(point.y);
}

fn shape_distance(point: vec2f) -> f32 {
    switch params.shape {
        case 0u: { return length(point) - 1.0; }
        case 1u: { return box_distance(point, vec2f(1.0)); }
        case 2u: { return triangle_distance(vec2f(point.x, -point.y)); }
        case 3u: { return (abs(point.x) + abs(point.y) - 1.0) * 0.70710678; }
        case 4u: {
            let rotated = vec2f(point.x + point.y, point.y - point.x) * 0.70710678;
            return plus_distance(rotated);
        }
        default: { return plus_distance(point); }
    }
}

@fragment
fn fs_main(input: VertexOutput) -> @location(0) vec4f {
    if (input.half_size <= 0.0) {
        discard;
    }

    let distance_pixels = shape_distance(input.local) * input.half_size;
    let outer_coverage = clamp(0.5 - distance_pixels, 0.0, 1.0);
    let fill_coverage = clamp(0.5 - distance_pixels - params.border_width, 0.0, 1.0);
    let border_coverage = outer_coverage - fill_coverage;
    let alpha = input.color.a * fill_coverage + params.border_color.a * border_coverage;
    let rgb = select(
        vec3f(0.0),
        (input.color.rgb * input.color.a * fill_coverage
            + params.border_color.rgb * params.border_color.a * border_coverage) / alpha,
        alpha > 0.0,
    );
    return vec4f(rgb, alpha);
}
`})}get(e){let t=this.byFormat.get(e);if(!t){let n=this.pipeline(this.flatShader,e,l,`fs_main`,[{arrayStride:12,stepMode:`vertex`,attributes:[{shaderLocation:0,offset:0,format:`float32x2`},{shaderLocation:1,offset:8,format:`unorm8x4`}]}]),r=[{arrayStride:8,stepMode:`instance`,attributes:[{shaderLocation:0,offset:0,format:`float32x2`}]},{arrayStride:8,stepMode:`instance`,attributes:[{shaderLocation:1,offset:0,format:`float32x2`}]}];t={flat:n,polyline:this.pipeline(this.polylineShader,e,l,`fs_main`,r),glow:this.pipeline(this.polylineShader,e,d,`fs_glow`,r),marker:this.pipeline(this.markerShader,e,l,`fs_main`,[{arrayStride:16,stepMode:`instance`,attributes:[{shaderLocation:0,offset:0,format:`float32x2`},{shaderLocation:1,offset:8,format:`float32`},{shaderLocation:2,offset:12,format:`unorm8x4`}]}]),text:this.pipeline(this.textShader,e,l,`fs_main`,[{arrayStride:52,stepMode:`instance`,attributes:[{shaderLocation:0,offset:0,format:`float32x2`},{shaderLocation:1,offset:8,format:`float32x2`},{shaderLocation:2,offset:16,format:`float32x2`},{shaderLocation:3,offset:24,format:`float32x2`},{shaderLocation:4,offset:32,format:`unorm8x4`},{shaderLocation:5,offset:36,format:`float32`},{shaderLocation:6,offset:40,format:`float32`},{shaderLocation:7,offset:44,format:`float32x2`}]}],this.textLayout),raster:this.pipeline(this.rasterShader,e,l,`fs_main`,[],this.rasterLayout),image:this.pipeline(this.imageShader,e,l,`fs_main`,[],this.textLayout)},this.byFormat.set(e,t)}return t}pipeline(e,t,n,r,i,a=this.layout){return this.gpu.createRenderPipeline({layout:a,vertex:{module:e,entryPoint:`vs_main`,buffers:i},fragment:{module:e,entryPoint:r,targets:[{format:t,blend:n}]},primitive:{topology:`triangle-list`,cullMode:`none`}})}};let p=i.vertex|i.uniform|i.storage,m={rgba8unorm:4,r8unorm:1,r32float:4};function h(e,t){if(!e)throw RangeError(t)}var g=class{device;sizeInBytes;usage;buffer;disposed=!1;constructor(e,t,n){this.device=e,this.sizeInBytes=t,this.usage=n,h(Number.isInteger(t)&&t>0&&t%4==0,`A buffer needs a size above 0 and a multiple of 4, not ${String(t)}.`),h(t<=e.capabilities.maxBufferSize,`${String(t)} bytes exceed the largest buffer of the device, ${String(e.capabilities.maxBufferSize)}.`),h(n!==0&&(n&~p)===0,`The usage ${String(n)} is no combination of BufferUsage flags.`);let r=GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC;n&i.vertex&&(r|=GPUBufferUsage.VERTEX),n&i.uniform&&(r|=GPUBufferUsage.UNIFORM),n&i.storage&&(r|=GPUBufferUsage.STORAGE),this.buffer=e.gpu.createBuffer({size:t,usage:r})}write(e,t){this.ensureUsable(),h(Number.isInteger(e)&&e>=0&&e%4==0,`The offset must be a multiple of 4 from 0, not ${String(e)}.`),h(t.byteLength%4==0,`The data must be a multiple of 4 bytes long, not ${String(t.byteLength)}.`),h(e+t.byteLength<=this.sizeInBytes,`${String(t.byteLength)} bytes at ${String(e)} do not fit into ${String(this.sizeInBytes)}.`),this.device.gpu.queue.writeBuffer(this.buffer,e,t.buffer,t.byteOffset,t.byteLength),this.device.uploadedByteCount+=t.byteLength}dispose(){this.disposed||(this.disposed=!0,this.buffer.destroy())}ensureUsable(){if(this.disposed)throw Error(`The buffer is disposed.`);this.device.ensureUsable()}},_=class{device;size;format;texture;view;disposed=!1;constructor(e,t,n){this.device=e,this.size=t,this.format=n;let r=e.capabilities.maxTextureDimension;h(Number.isInteger(t.width)&&Number.isInteger(t.height)&&t.width>0&&t.height>0&&t.width<=r&&t.height<=r,`A texture needs a size from 1 to ${String(r)} on each side, not ${String(t.width)} × ${String(t.height)}.`),h(n in m,`"${n}" is no texture format.`),this.texture=e.gpu.createTexture({size:{width:t.width,height:t.height},format:n,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.COPY_SRC}),this.view=this.texture.createView()}write(e){this.ensureUsable();let t=this.size.width*m[this.format];h(e.byteLength===t*this.size.height,`The texture takes ${String(t*this.size.height)} bytes, not ${String(e.byteLength)}.`),this.device.gpu.queue.writeTexture({texture:this.texture},e.buffer,{offset:e.byteOffset,bytesPerRow:t,rowsPerImage:this.size.height},{width:this.size.width,height:this.size.height}),this.device.uploadedByteCount+=e.byteLength}writeRow(e,t){this.ensureUsable();let n=this.size.width*m[this.format];h(Number.isInteger(e)&&e>=0&&e<this.size.height,`Row ${String(e)} is outside of 0..${String(this.size.height-1)}.`),h(t.byteLength===n,`A row takes ${String(n)} bytes, not ${String(t.byteLength)}.`),this.device.gpu.queue.writeTexture({texture:this.texture,origin:{x:0,y:e}},t.buffer,{offset:t.byteOffset,bytesPerRow:n},{width:this.size.width,height:1}),this.device.uploadedByteCount+=n}dispose(){this.disposed||(this.disposed=!0,this.texture.destroy())}ensureUsable(){if(this.disposed)throw Error(`The texture is disposed.`);this.device.ensureUsable()}},v;(function(e){e[e.Flat=0]=`Flat`,e[e.Polyline=1]=`Polyline`,e[e.Markers=2]=`Markers`,e[e.Glyphs=3]=`Glyphs`,e[e.Raster=4]=`Raster`,e[e.Image=5]=`Image`})(v||={});let y={nearest:0,mean:1,maximum:2},b={circle:0,square:1,triangle:2,diamond:3,cross:4,plus:5};var x=class{kind=v.Flat;first=0;count=0;buffer;texture;hasClip=!1;clipX=0;clipY=0;clipWidth=0;clipHeight=0;slot=0;width=0;red=0;green=0;blue=0;alpha=0;scaleX=1;scaleY=1;offsetX=0;offsetY=0;extra=0;extra2=0;turn;colormap;raster};let S=(...e)=>e.every(Number.isFinite),C=t;var w=class{device;target;pipelines;ops=[];opCount=0;slots=1;hasClear=!1;clearValue={r:0,g:0,b:0,a:0};turn;vertexWords=/* @__PURE__ */ new Float32Array(3072);vertexColors=new Uint32Array(this.vertexWords.buffer);vertexCount=0;uniformFloats=/* @__PURE__ */ new Float32Array;uniformWords=/* @__PURE__ */ new Uint32Array;glyphWords=/* @__PURE__ */ new Float32Array(3328);glyphCount=0;glyphBuffer;textureGroups=/* @__PURE__ */ new WeakMap;valueGroups=/* @__PURE__ */ new WeakMap;vertexBuffer;uniformBuffer;uniformGroup;uniformStride;offset=/* @__PURE__ */ new Uint32Array(1);attachment;passDescriptor;constructor(e){this.device=e,this.pipelines=new f(e.gpu);let t=e.gpu.limits.minUniformBufferOffsetAlignment;this.uniformStride=Math.ceil(144/t)*t,this.attachment={view:void 0,loadOp:`load`,storeOp:`store`,clearValue:this.clearValue},this.passDescriptor={colorAttachments:[this.attachment]}}get isActive(){return this.target!==void 0}begin(e){if(e.size.width===0||e.size.height===0)throw RangeError(`A target without size gets no frames; stop drawing until it has one.`);return this.target=e,this.reset(),this.hasClear=!1,this.turn=void 0,this}clear(e){this.ensureRecording(),this.reset(),this.hasClear=!0,this.clearValue.r=e.r/255,this.clearValue.g=e.g/255,this.clearValue.b=e.b/255,this.clearValue.a=e.a/255}fillRectangle(e,t){if(this.ensureRecording(),!T(e))return;let n=e.x+e.width,r=e.y+e.height,i=C(t);this.beginTriangle(),this.vertex(e.x,e.y,i),this.vertex(n,e.y,i),this.vertex(n,r,i),this.beginTriangle(),this.vertex(e.x,e.y,i),this.vertex(n,r,i),this.vertex(e.x,r,i)}fillLinearGradient(e,t,n,r){if(this.ensureRecording(),!T(e))return;let i=e.x+e.width,a=e.y+e.height,o=C(t),s=C(n),c=r?o:s,l=r?s:o;this.beginTriangle(),this.vertex(e.x,e.y,o),this.vertex(i,e.y,c),this.vertex(i,a,s),this.beginTriangle(),this.vertex(e.x,e.y,o),this.vertex(i,a,s),this.vertex(e.x,a,l)}fillTriangle(e,t,n,r,i,a,o){if(this.ensureRecording(),S(e,t,n,r,i,a)){let s=C(o);this.beginTriangle(),this.vertex(e,t,s),this.vertex(n,r,s),this.vertex(i,a,s)}}fillMesh(e,t,n){this.ensureRecording();let i=Math.min(t,Math.floor(e.length/3)),a=i-i%3;if(a<=0)return;let o=this.nextOp(v.Flat);o.first=this.vertexCount,o.count=a,this.setClip(o,n),this.ensureVertices(a);let s=r(e),c=e.byteOffset/4;for(let t=0;t<a;t++)this.vertex(e[t*3],e[t*3+1],s[c+t*3+2])}drawTextPlaceholder(e,t){this.fillRectangle(e,t)}drawPolyline(e,t,n,r){this.ensureRecording();let i=this.vertexSource(e);if(n<2)return;D(e,t,n,8);let a=this.nextOp(v.Polyline);a.buffer=i,a.first=t,a.count=n,a.width=r.widthInPixels,E(a,r.color),a.scaleX=r.scaleX??1,a.scaleY=r.scaleY??1,a.offsetX=r.offsetX??0,a.offsetY=r.offsetY??0,a.extra=r.glowRadius??0,a.extra2=r.glowIntensity??0,a.slot=this.slots++,a.turn=this.turn,this.setClip(a,r.clip)}drawMarkers(e,t,n,r){this.ensureRecording();let i=this.vertexSource(e);if(n<1)return;D(e,t,n,16);let a=this.nextOp(v.Markers);a.buffer=i,a.first=t,a.count=n,a.width=r.borderWidthInPixels,E(a,r.borderColor),a.scaleX=r.scaleX??1,a.scaleY=r.scaleY??1,a.offsetX=r.offsetX??0,a.offsetY=r.offsetY??0,a.extra=r.sizeScale??1,a.extra2=b[r.shape],a.slot=this.slots++,a.turn=this.turn,this.setClip(a,r.clip)}drawGlyphs(e,t,n){if(this.ensureRecording(),!(e instanceof _)||e.device!==this.device)throw TypeError(`The atlas belongs to another device.`);e.ensureUsable();let i=Math.min(n,Math.floor(t.length/13));if(i<=0)return;let a=this.nextOp(v.Glyphs);a.texture=e,a.first=this.glyphCount,a.count=i;let o=(this.glyphCount+i)*13;if(o>this.glyphWords.length){let e=new Float32Array(Math.max(o,this.glyphWords.length*2));e.set(this.glyphWords.subarray(0,this.glyphCount*13)),this.glyphWords=e}let s=r(t),c=t.byteOffset/4,l=r(this.glyphWords),u=this.glyphCount*13;for(let e=0;e<i*13;e++)l[u+e]=s[c+e];this.glyphCount+=i}drawImage(e,t){if(this.ensureRecording(),!(e instanceof _)||e.device!==this.device)throw TypeError(`The image belongs to another device.`);if(e.ensureUsable(),!(t.width>0&&t.height>0))return;let n=this.nextOp(v.Image);n.texture=e,n.scaleX=t.width,n.scaleY=t.height,n.offsetX=t.x,n.offsetY=t.y,n.slot=this.slots++,n.turn=this.turn}drawRaster(e,t,n,r){this.ensureRecording();for(let n of[e,t]){if(!(n instanceof _)||n.device!==this.device)throw TypeError(`The texture belongs to another device.`);n.ensureUsable()}let i=this.nextOp(v.Raster);i.texture=e,i.colormap=t,i.raster=r,i.scaleX=n.width,i.scaleY=n.height,i.offsetX=n.x,i.offsetY=n.y,i.slot=this.slots++,i.turn=this.turn}setQuarterTurn(e){this.ensureRecording(),this.turn=e}submit(){this.ensureRecording();let e=this.target,t=this.device.gpu;this.uploadVertices(),this.uploadGlyphs(),this.uploadUniforms(e);let n=this.pipelines.get(e.format),r=t.createCommandEncoder();this.attachment.view=e.frameView(),this.attachment.loadOp=this.hasClear?`clear`:`load`;let i=r.beginRenderPass(this.passDescriptor),{width:a,height:o}=e.size;for(let e=0;e<this.opCount;e++){let t=this.ops[e];this.offset[0]=t.slot*this.uniformStride,i.setBindGroup(0,this.uniformGroup,this.offset),t.hasClip&&O(i,t,a,o),this.drawOp(i,t,n),this.device.drawCallCount++,t.hasClip&&i.setScissorRect(0,0,a,o)}i.end(),t.queue.submit([r.finish()]),this.finish()}drawOp(e,t,n){if(t.kind===v.Flat)e.setPipeline(n.flat),e.setVertexBuffer(0,this.vertexBuffer),e.draw(t.count,1,t.first,0);else if(t.kind===v.Glyphs)e.setPipeline(n.text),e.setBindGroup(1,this.textureGroup(t.texture)),e.setVertexBuffer(0,this.glyphBuffer,t.first*52,t.count*52),e.draw(6,t.count,0,0);else if(t.kind===v.Raster)e.setPipeline(n.raster),e.setBindGroup(1,this.valuesGroup(t.texture)),e.setBindGroup(2,this.textureGroup(t.colormap)),e.draw(6,1,0,0);else if(t.kind===v.Image)e.setPipeline(n.image),e.setBindGroup(1,this.textureGroup(t.texture)),e.draw(6,1,0,0);else if(t.kind===v.Markers)e.setPipeline(n.marker),e.setVertexBuffer(0,t.buffer,t.first*16,t.count*16),e.draw(6,t.count,0,0);else{let r=t.first*8,i=(t.count-1)*8;e.setVertexBuffer(0,t.buffer,r,i),e.setVertexBuffer(1,t.buffer,r+8,i),t.extra>0&&(e.setPipeline(n.glow),e.draw(6,t.count-1,0,0),this.device.drawCallCount++),e.setPipeline(n.polyline),e.draw(6,t.count-1,0,0)}}dispose(){this.isActive&&this.finish()}reset(){for(let e=0;e<this.opCount;e++){let t=this.ops[e];t.buffer=void 0,t.texture=void 0}this.opCount=0,this.slots=1,this.vertexCount=0,this.glyphCount=0}finish(){this.reset(),this.target=void 0,this.attachment.view=void 0}nextOp(e){let t=this.ops[this.opCount];return t||(t=new x,this.ops.push(t)),this.opCount++,t.kind=e,t.slot=0,t.count=0,t.hasClip=!1,t.turn=void 0,t}beginTriangle(){let e=this.opCount>0?this.ops[this.opCount-1]:void 0,t=e?.kind===v.Flat&&!e.hasClip&&e.first+e.count===this.vertexCount,n=t?e:this.nextOp(v.Flat);t||(n.first=this.vertexCount),n.count+=3,this.ensureVertices(3)}vertex(e,t,n){let r=this.vertexCount*3;this.turn===void 0?(this.vertexWords[r]=e,this.vertexWords[r+1]=t):(this.vertexWords[r]=this.turn-t,this.vertexWords[r+1]=e),this.vertexColors[r+2]=n,this.vertexCount++}ensureVertices(e){let t=(this.vertexCount+e)*3;if(t>this.vertexWords.length){let e=new Float32Array(Math.max(t,this.vertexWords.length*2));e.set(this.vertexWords.subarray(0,this.vertexCount*3)),this.vertexWords=e,this.vertexColors=new Uint32Array(e.buffer)}}setClip(e,t){t&&(e.hasClip=!0,this.turn===void 0?(e.clipX=t.x,e.clipY=t.y,e.clipWidth=t.width,e.clipHeight=t.height):(e.clipX=this.turn-(t.y+t.height),e.clipY=t.x,e.clipWidth=t.height,e.clipHeight=t.width))}valuesGroup(e){let t=this.valueGroups.get(e);return t||(t=this.device.gpu.createBindGroup({layout:this.pipelines.valuesLayout,entries:[{binding:0,resource:e.view}]}),this.valueGroups.set(e,t)),t}textureGroup(e){let t=this.textureGroups.get(e);return t||(t=this.device.gpu.createBindGroup({layout:this.pipelines.textureLayout,entries:[{binding:0,resource:e.view}]}),this.textureGroups.set(e,t)),t}uploadGlyphs(){if(this.glyphCount===0)return;let e=this.glyphCount*52;if(!this.glyphBuffer||this.glyphBuffer.size<e){let t=Math.max(e,(this.glyphBuffer?.size??0)*2);this.glyphBuffer?.destroy(),this.glyphBuffer=this.device.gpu.createBuffer({size:t,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST})}this.device.gpu.queue.writeBuffer(this.glyphBuffer,0,this.glyphWords.buffer,0,e)}uploadVertices(){if(this.vertexCount===0)return;let e=this.vertexCount*12;if(!this.vertexBuffer||this.vertexBuffer.size<e){let t=Math.max(e,(this.vertexBuffer?.size??0)*2);this.vertexBuffer?.destroy(),this.vertexBuffer=this.device.gpu.createBuffer({size:t,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST})}this.device.gpu.queue.writeBuffer(this.vertexBuffer,0,this.vertexWords.buffer,0,e)}rasterUniforms(e,t){let n=this.uniformFloats;n[e+2]=+(t.isInterpolated===!0),n[e+4]=y[t.reduction??`nearest`],n[e+12]=+(t.isLogarithmic===!0),this.uniformWords[e+13]=t.rowShift??0,n[e+14]=t.minimum,n[e+15]=t.maximum,n[e+16]=t.sectionX??0,n[e+17]=t.sectionY??0,n[e+18]=t.sectionWidth??1,n[e+19]=t.sectionHeight??1;let r=(t,r)=>{n[e+t]=r?r.r/255:-1,n[e+t+1]=r?r.g/255:-1,n[e+t+2]=r?r.b/255:-1,n[e+t+3]=r?r.a/255:-1};r(20,t.missingColor??{r:0,g:0,b:0,a:0}),r(24,t.belowColor),r(28,t.aboveColor)}uploadUniforms(e){let t=this.uniformStride/4,n=this.slots*t;this.uniformFloats.length<n&&(this.uniformFloats=new Float32Array(Math.max(n,this.uniformFloats.length*2)),this.uniformWords=new Uint32Array(this.uniformFloats.buffer));let r=this.uniformFloats,{width:i,height:a}=e.size;r.fill(0,0,n),r[0]=i,r[1]=a;for(let e=0;e<this.opCount;e++){let n=this.ops[e];if(n.kind===v.Flat)continue;let o=n.slot*t;r[o]=i,r[o+1]=a,r[o+2]=n.width,r[o+4]=n.red,r[o+5]=n.green,r[o+6]=n.blue,r[o+7]=n.alpha,r[o+8]=n.scaleX,r[o+9]=n.scaleY,r[o+10]=n.offsetX,r[o+11]=n.offsetY,r[o+12]=n.extra,n.kind===v.Markers?this.uniformWords[o+13]=n.extra2:r[o+13]=n.extra2,n.kind===v.Raster&&n.raster&&this.rasterUniforms(o,n.raster),n.turn!==void 0&&(r[o+32]=1,r[o+33]=n.turn)}let o=this.slots*this.uniformStride;if(!this.uniformBuffer||this.uniformBuffer.size<o){let e=Math.max(o,(this.uniformBuffer?.size??0)*2);this.uniformBuffer?.destroy(),this.uniformBuffer=this.device.gpu.createBuffer({size:e,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.uniformGroup=this.device.gpu.createBindGroup({layout:this.pipelines.uniformLayout,entries:[{binding:0,resource:{buffer:this.uniformBuffer,size:144}}]})}this.device.gpu.queue.writeBuffer(this.uniformBuffer,0,r.buffer,0,o)}vertexSource(e){if(!(e instanceof g)||e.device!==this.device)throw TypeError(`The buffer belongs to another device.`);if((e.usage&i.vertex)===0)throw TypeError(`The buffer was not created for vertex data.`);return e.ensureUsable(),e.buffer}ensureRecording(){if(!this.target)throw Error(`The frame is not recording: it was submitted or disposed.`);this.target.ensureUsable()}};function T(e){return S(e.x,e.y,e.width,e.height)&&e.width>0&&e.height>0}function E(e,t){e.red=t.r/255,e.green=t.g/255,e.blue=t.b/255,e.alpha=t.a/255}function D(e,t,n,r){if(!Number.isInteger(t)||!Number.isInteger(n)||t<0||(t+n)*r>e.sizeInBytes)throw RangeError(`${String(n)} elements from ${String(t)} do not fit into a buffer of ${String(e.sizeInBytes)} bytes.`)}function O(e,t,n,r){let i=(e,t,n)=>Math.min(n,Math.max(t,e)),a=i(Math.floor(t.clipX),0,n),o=i(Math.floor(t.clipY),0,r),s=i(Math.ceil(t.clipX+t.clipWidth),a,n),c=i(Math.ceil(t.clipY+t.clipHeight),o,r);e.setScissorRect(a,o,s-a,c-o)}var k=class{device;currentSize;currentDpiScale;format;disposed=!1;constructor(e,t,n,r){this.device=e,this.currentSize=t,this.currentDpiScale=n,this.format=r,A(t,e.capabilities.maxTextureDimension,!0)}get size(){return this.currentSize}get dpiScale(){return this.currentDpiScale}dispose(){this.disposed||(this.disposed=!0,this.release())}ensureUsable(){if(this.disposed)throw Error(`The render target is disposed.`);this.device.ensureUsable()}};function A(e,t,n){let r=+!n,i=e=>Number.isInteger(e)&&e>=r&&e<=t;if(!i(e.width)||!i(e.height))throw RangeError(`A target needs a size from ${String(r)} to ${String(t)} on each side, not ${String(e.width)} × ${String(e.height)}.`)}var j=class extends k{texture;view;constructor(e,t,n){super(e,t,n,`rgba8unorm`),A(t,e.capabilities.maxTextureDimension,!1),this.texture=e.gpu.createTexture({size:{width:t.width,height:t.height},format:`rgba8unorm`,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_SRC}),this.view=this.texture.createView()}frameView(){return this.view}async readPixels(){this.ensureUsable();let{width:e,height:t}=this.size,n=e*4,r=Math.ceil(n/256)*256,i=this.device.gpu,a=i.createBuffer({size:r*t,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let o=i.createCommandEncoder();o.copyTextureToBuffer({texture:this.texture},{buffer:a,bytesPerRow:r},{width:e,height:t}),i.queue.submit([o.finish()]),await a.mapAsync(GPUMapMode.READ);let s=new Uint8Array(a.getMappedRange()),c=new Uint8Array(n*t);for(let e=0;e<t;e++)c.set(s.subarray(e*r,e*r+n),e*n);return a.unmap(),c}finally{a.destroy()}}release(){this.texture.destroy()}},M=class extends k{canvas;context;constructor(e,t,n,r,i){super(e,n,r,i);let a=t.canvas,o=typeof a?.getContext==`function`?a.getContext(`webgpu`):null;if(!a||!o)throw TypeError(`The surface is no canvas with a WebGPU context.`);this.canvas=a,this.context=o,o.configure({device:e.gpu,format:i,alphaMode:`opaque`}),this.applySize()}resize(e,t){this.ensureUsable(),A(e,this.device.capabilities.maxTextureDimension,!0),this.currentSize=e,this.currentDpiScale=t,this.applySize()}frameView(){return this.context.getCurrentTexture().createView()}release(){this.context.unconfigure()}applySize(){this.canvas.width!==this.size.width&&(this.canvas.width=this.size.width),this.canvas.height!==this.size.height&&(this.canvas.height=this.size.height)}};async function N(e={}){let t=e.gpu??globalThis.navigator?.gpu;if(!t)return;let n=await t.requestAdapter({powerPreference:e.powerPreference??`high-performance`});if(!n)return;let r=n.limits,i=n.features.has(`float32-filterable`)?[`float32-filterable`]:[],a=await n.requestDevice({requiredFeatures:i,requiredLimits:{maxBufferSize:r.maxBufferSize,maxStorageBufferBindingSize:r.maxStorageBufferBindingSize,maxTextureDimension2D:r.maxTextureDimension2D,maxTextureDimension3D:r.maxTextureDimension3D}}),o=n.info,s=[o.vendor,o.architecture].filter(e=>e!==``).join(` `);return new P(a,{backendName:s===``?`WebGPU`:`WebGPU (${s})`,supportsCompute:!0,maxBufferSize:a.limits.maxBufferSize,maxTextureDimension:a.limits.maxTextureDimension2D,maxSampleCount:4},t.getPreferredCanvasFormat()).watchLoss()}var P=class{gpu;capabilities;canvasFormat;disposed=!1;lost;lostListeners=/* @__PURE__ */ new Set;validationErrors=[];frame;drawCallCount=0;uploadedByteCount=0;constructor(e,t,n=`bgra8unorm`){this.gpu=e,this.capabilities=t,this.canvasFormat=n,this.frame=new w(this),e.addEventListener(`uncapturederror`,e=>{this.validationErrors.length<20&&this.validationErrors.push(e.error.message)})}watchLoss(){return this.gpu.lost.then(e=>{this.disposed||this.markLost(e.message===``?`The device was lost (${e.reason}).`:e.message)}),this}get isLost(){return this.lost!==void 0}get lostReason(){return this.lost}get errors(){return this.validationErrors}onLost(e){return this.lost===void 0?(this.lostListeners.add(e),()=>this.lostListeners.delete(e)):(e(this.lost),()=>void 0)}simulateLoss(){this.ensureNotDisposed(),this.markLost(`The device loss was simulated.`),this.gpu.destroy()}createBuffer(e){return this.ensureUsable(),new g(this,e.sizeInBytes,e.usage)}createTexture(e){return this.ensureUsable(),new _(this,e.size,e.format)}createOffscreenTarget(e,t){return this.ensureUsable(),new j(this,e,t)}createSurfaceTarget(e,t,n){return this.ensureUsable(),new M(this,e,t,n,this.canvasFormat)}beginFrame(e){if(this.ensureUsable(),!(e instanceof k)||e.device!==this)throw TypeError(`The target belongs to another device.`);if(this.frame.isActive)throw Error(`A frame is still being recorded; submit or dispose it first.`);return e.ensureUsable(),this.frame.begin(e)}async whenIdle(){this.ensureNotDisposed(),this.lost===void 0&&await this.gpu.queue.onSubmittedWorkDone()}dispose(){this.disposed||(this.disposed=!0,this.lostListeners.clear(),this.gpu.destroy())}ensureUsable(){if(this.ensureNotDisposed(),this.lost!==void 0)throw new e(this.lost)}ensureNotDisposed(){if(this.disposed)throw Error(`The render device is disposed.`)}markLost(e){if(this.lost!==void 0)return;this.lost=e;let t=[...this.lostListeners];this.lostListeners.clear();for(let n of t)n(e)}};c(globalThis,()=>N())})();