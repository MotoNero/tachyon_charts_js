(function(){var e=class extends Error{constructor(e=`The render device was lost.`){super(e),this.name=`DeviceLostError`}};function t(e){return((e.a&255)<<24|(e.b&255)<<16|(e.g&255)<<8|e.r&255)>>>0}let n=/* @__PURE__ */ new WeakMap;function r(e){let t=n.get(e.buffer);return t||(t=new Uint32Array(e.buffer,0,Math.floor(e.buffer.byteLength/4)),n.set(e.buffer,t)),t}let i={vertex:1,uniform:2,storage:4},a={createBuffer:1,writeBuffer:2,disposeBuffer:3,createTexture:4,writeTexture:5,writeTextureRow:6,disposeTexture:7,createSurfaceTarget:8,createOffscreenTarget:9,resizeTarget:10,disposeTarget:11,beginFrame:12,clear:13,fillRectangle:14,fillLinearGradient:15,fillTriangle:16,fillMesh:17,drawTextPlaceholder:18,drawPolyline:19,drawMarkers:20,drawGlyphs:21,drawImage:22,drawRaster:23,setQuarterTurn:24,submit:25,disposeFrame:26,readPixels:27,whenIdle:28,simulateLoss:29,dispose:30},o=globalThis.performance??Date;var s=class{device;send;buffers=/* @__PURE__ */ new Map;textures=/* @__PURE__ */ new Map;targets=/* @__PURE__ */ new Map;frames=/* @__PURE__ */ new Map;ops=/* @__PURE__ */ new Float64Array;arena=/* @__PURE__ */ new Uint8Array;objects=[];at=0;constructor(e,t){this.device=e,this.send=t}run(e){for(this.ops=e.ops,this.arena=e.arena,this.objects=e.objects,this.at=0;this.at<this.ops.length;)this.step(this.num())}num(){return this.ops[this.at++]??0}object(){return this.objects[this.num()]}rect(){return{x:this.num(),y:this.num(),width:this.num(),height:this.num()}}color(){return{r:this.num(),g:this.num(),b:this.num(),a:this.num()}}bytes(){let e=this.num(),t=this.num(),n=this.num();return e<0?new Uint8Array(this.arena.buffer,this.arena.byteOffset+t,n):new Uint8Array(this.objects[e],t,n)}floats(){let e=this.bytes();return new Float32Array(e.buffer,e.byteOffset,e.byteLength/4)}frame(){let e=this.frames.get(this.num());if(!e)throw Error(`The batch refers to a frame that is not open.`);return e}buffer(){let e=this.buffers.get(this.num());if(!e)throw Error(`The batch refers to a buffer that does not exist.`);return e}texture(){let e=this.textures.get(this.num());if(!e)throw Error(`The batch refers to a texture that does not exist.`);return e}target(){let e=this.targets.get(this.num());if(!e)throw Error(`The batch refers to a target that does not exist.`);return e}size(){return{width:this.num(),height:this.num()}}step(e){switch(e){case a.createBuffer:{let e=this.num();this.buffers.set(e,this.device.createBuffer({sizeInBytes:this.num(),usage:this.num()}));break}case a.writeBuffer:{let e=this.buffer(),t=this.num();e.write(t,this.bytes());break}case a.disposeBuffer:{let e=this.num();this.buffers.get(e)?.dispose(),this.buffers.delete(e);break}case a.createTexture:{let e=this.num(),t=this.size();this.textures.set(e,this.device.createTexture({size:t,format:this.object()}));break}case a.writeTexture:this.texture().write(this.bytes());break;case a.writeTextureRow:{let e=this.texture(),t=this.num();e.writeRow(t,this.bytes());break}case a.disposeTexture:{let e=this.num();this.textures.get(e)?.dispose(),this.textures.delete(e);break}case a.createSurfaceTarget:{let e=this.num(),t=this.size(),n=this.num();this.targets.set(e,this.device.createSurfaceTarget({kind:`canvas`,canvas:this.object()},t,n));break}case a.createOffscreenTarget:{let e=this.num(),t=this.size();this.targets.set(e,this.device.createOffscreenTarget(t,this.num()));break}case a.resizeTarget:{let e=this.target(),t=this.size();e.resize(t,this.num());break}case a.disposeTarget:{let e=this.num();this.targets.get(e)?.dispose(),this.targets.delete(e);break}case a.beginFrame:{let e=this.num();this.frames.set(e,this.device.beginFrame(this.target()));break}default:this.drawStep(e)}}drawStep(e){switch(e){case a.clear:this.frame().clear(this.color());break;case a.fillRectangle:this.frame().fillRectangle(this.rect(),this.color());break;case a.fillLinearGradient:this.frame().fillLinearGradient(this.rect(),this.color(),this.color(),this.num()!==0);break;case a.fillTriangle:this.frame().fillTriangle(this.num(),this.num(),this.num(),this.num(),this.num(),this.num(),this.color());break;case a.fillMesh:{let e=this.frame(),t=this.floats(),n=this.num(),r=this.num()!==0,i=this.rect();e.fillMesh(t,n,r?i:void 0);break}case a.drawTextPlaceholder:this.frame().drawTextPlaceholder(this.rect(),this.color());break;case a.drawPolyline:this.frame().drawPolyline(this.buffer(),this.num(),this.num(),this.object());break;case a.drawMarkers:this.frame().drawMarkers(this.buffer(),this.num(),this.num(),this.object());break;case a.drawGlyphs:this.frame().drawGlyphs(this.texture(),this.floats(),this.num());break;case a.drawImage:this.frame().drawImage(this.texture(),this.rect());break;case a.drawRaster:this.frame().drawRaster(this.texture(),this.texture(),this.rect(),this.object());break;case a.setQuarterTurn:{let e=this.frame(),t=this.num();e.setQuarterTurn(Number.isNaN(t)?void 0:t);break}case a.submit:this.frame().submit();break;case a.disposeFrame:{let e=this.num();this.frames.get(e)?.dispose(),this.frames.delete(e);break}default:this.requestStep(e)}}requestStep(e){switch(e){case a.readPixels:{let e=this.target(),t=this.num();e.readPixels().then(e=>{this.send({type:`pixels`,request:t,pixels:e},[e.buffer])});break}case a.whenIdle:{let e=this.num();this.device.whenIdle().then(()=>{this.send({type:`idle`,request:e})});break}case a.simulateLoss:this.device.simulateLoss();break;case a.dispose:this.dispose();break;default:throw Error(`Unknown render operation ${String(e)}.`)}}dispose(){for(let e of this.frames.values())e.dispose();for(let e of this.targets.values())e.dispose();for(let e of this.textures.values())e.dispose();for(let e of this.buffers.values())e.dispose();this.frames.clear(),this.targets.clear(),this.textures.clear(),this.buffers.clear(),this.device.dispose()}};function c(e,t){let n,r,i=(t,n=[])=>{e.postMessage(t,n)};e.addEventListener(`message`,e=>{let a=e.data;if(a.type===`init`)t().then(e=>{e?(r=e,n=new s(e,i),e.onLost(e=>{i({type:`lost`,reason:e})}),i({type:`ready`,capabilities:{...e.capabilities}})):i({type:`unavailable`,reason:`The worker has no device to draw with.`})},e=>{i({type:`unavailable`,reason:String(e)})});else if(a.type===`batch`&&n&&r){let e=a,t=o.now();try{n.run(e)}catch(e){i({type:`error`,message:e instanceof Error?e.message:String(e)})}i({type:`done`,frames:e.frames,drawCalls:r.drawCallCount,uploadedBytes:r.uploadedByteCount,milliseconds:o.now()-t})}}),e.start?.()}let l=`#version 300 es
// One instanced quad per line segment, from polyline.wgsl of the .NET version. The fragment shader computes the
// distance to the segment, which gives analytic anti-aliasing and round joins and caps without MSAA.

precision highp float;
precision highp int;

// The layout of the uniforms is the one of the WGSL shaders, so that both backends fill them alike.
layout(std140) uniform Params {
    vec2 target_size;
    float width;
    vec4 color;
    vec2 scale;
    vec2 offset;
    float glow_radius;
    float glow_intensity;
    vec4 unused_a;
    vec4 unused_b;
    vec4 unused_c;
    vec4 unused_d;
    vec4 turn;
};

layout(location = 0) in vec2 start;
layout(location = 1) in vec2 end;

// Position in the segment frame: x along the segment from its start, y across it.
out vec2 v_local;
flat out float v_segment_length;

const vec2 corners[6] = vec2[6](
    vec2(0.0, -1.0), vec2(1.0, -1.0), vec2(1.0, 1.0),
    vec2(0.0, -1.0), vec2(1.0, 1.0), vec2(0.0, 1.0)
);

// A quarter turn clockwise for a chart whose X axis runs down: (x, y) lands at (sum - y, x).
vec2 turned(vec2 point) {
    if (turn.x > 0.5) {
        return vec2(turn.y - point.y, point.x);
    }
    return point;
}

// Lines below one pixel render one pixel wide with reduced coverage.
float half_width() {
    return max(width, 1.0) * 0.5;
}

void main() {
    // A gap point interrupts the line. All corners collapse, so the quad covers nothing.
    if (start.x >= 1e30 || end.x >= 1e30) {
        gl_Position = vec4(0.0, 0.0, 0.0, 1.0);
        v_local = vec2(0.0);
        v_segment_length = 0.0;
        return;
    }

    vec2 first = start * scale + offset;
    vec2 segment = (end - start) * scale;
    float segment_length = length(segment);
    vec2 direction = segment_length > 0.0 ? segment / segment_length : vec2(1.0, 0.0);
    vec2 normal = vec2(-direction.y, direction.x);

    // One extra pixel leaves room for the anti-aliased edge and the round caps.
    float extent = half_width() + 1.0 + glow_radius;
    vec2 corner = corners[gl_VertexID];
    float along = corner.x * (segment_length + 2.0 * extent) - extent;
    float across = corner.y * extent;

    vec2 position = first + direction * along + normal * across;
    vec2 ndc = turned(position) / target_size * 2.0 - 1.0;

    gl_Position = vec4(ndc.x, -ndc.y, 0.0, 1.0);
    v_local = vec2(along, across);
    v_segment_length = segment_length;
}
`,u=[{location:0,size:2,bytes:!1,offset:0},{location:1,size:2,bytes:!1,offset:8},{location:2,size:2,bytes:!1,offset:16},{location:3,size:2,bytes:!1,offset:24},{location:4,size:4,bytes:!0,offset:32},{location:5,size:1,bytes:!1,offset:36},{location:6,size:1,bytes:!1,offset:40},{location:7,size:2,bytes:!1,offset:44}];function d(e){let t=(t,n,r,i,a,o=[])=>{let s=p(e,t,n,r),c=e.getUniformBlockIndex(s,`Params`);c!==e.INVALID_INDEX&&e.uniformBlockBinding(s,c,0),e.useProgram(s),o.forEach((t,n)=>{e.uniform1i(e.getUniformLocation(s,t),n)}),e.useProgram(null);let l=e.createVertexArray();e.bindVertexArray(l);for(let t of i)e.enableVertexAttribArray(t.location);return e.bindVertexArray(null),{program:s,vertexArray:l,attributes:i,stride:a}},n=[{location:0,size:2,bytes:!1,offset:0},{location:1,size:2,bytes:!1,offset:8}];return{flat:t(`flat`,`#version 300 es
// Solid triangles with per-vertex color, from flat.wgsl of the .NET version. Positions are pixels relative to the top
// left of the target.

precision highp float;
precision highp int;

layout(std140) uniform Params {
    vec2 target_size;
};

layout(location = 0) in vec2 position;
layout(location = 1) in vec4 color;

out vec4 v_color;

void main() {
    vec2 ndc = position / target_size * 2.0 - 1.0;
    gl_Position = vec4(ndc.x, -ndc.y, 0.0, 1.0);
    v_color = color;
}
`,`#version 300 es
// Solid triangles with per-vertex color, from flat.wgsl of the .NET version.

precision highp float;
precision highp int;

in vec4 v_color;

out vec4 fragment;

void main() {
    fragment = v_color;
}
`,[{location:0,size:2,bytes:!1,offset:0},{location:1,size:4,bytes:!0,offset:8}],12),polyline:t(`polyline`,l,`#version 300 es
// The coverage of a line segment, from fs_main of polyline.wgsl of the .NET version.

precision highp float;
precision highp int;

layout(std140) uniform Params {
    vec2 target_size;
    float width;
    vec4 color;
    vec2 scale;
    vec2 offset;
    float glow_radius;
    float glow_intensity;
    vec4 unused_a;
    vec4 unused_b;
    vec4 unused_c;
    vec4 unused_d;
    vec4 turn;
};

in vec2 v_local;
flat in float v_segment_length;

out vec4 fragment;

float half_width() {
    return max(width, 1.0) * 0.5;
}

float segment_distance() {
    float nearest = clamp(v_local.x, 0.0, v_segment_length);
    return length(vec2(v_local.x - nearest, v_local.y));
}

void main() {
    float distance = segment_distance();
    float coverage = clamp(half_width() + 0.5 - distance, 0.0, 1.0) * min(width, 1.0);
    fragment = vec4(color.rgb, color.a * coverage);
}
`,n,8),glow:t(`polyline glow`,l,`#version 300 es
// The glow around a line segment, from fs_glow of polyline.wgsl of the .NET version. Drawn with a maximum blend:
// neighboring segments overlap, and their glow must not add up.

precision highp float;
precision highp int;

layout(std140) uniform Params {
    vec2 target_size;
    float width;
    vec4 color;
    vec2 scale;
    vec2 offset;
    float glow_radius;
    float glow_intensity;
    vec4 unused_a;
    vec4 unused_b;
    vec4 unused_c;
    vec4 unused_d;
    vec4 turn;
};

in vec2 v_local;
flat in float v_segment_length;

out vec4 fragment;

float segment_distance() {
    float nearest = clamp(v_local.x, 0.0, v_segment_length);
    return length(vec2(v_local.x - nearest, v_local.y));
}

void main() {
    float reach = segment_distance() / glow_radius;
    float alpha = color.a * glow_intensity * exp(-2.0 * reach * reach);
    fragment = vec4(color.rgb * alpha, alpha);
}
`,n,8),marker:t(`marker`,`#version 300 es
// One instanced quad per scatter point, from marker.wgsl of the .NET version.

precision highp float;
precision highp int;

layout(std140) uniform Params {
    vec2 target_size;
    float border_width;
    vec4 border_color;
    vec2 scale;
    vec2 offset;
    float size_scale;
    uint shape;
    vec4 unused_a;
    vec4 unused_b;
    vec4 unused_c;
    vec4 unused_d;
    vec4 turn;
};

layout(location = 0) in vec2 marker_position;
layout(location = 1) in float marker_size;
layout(location = 2) in vec4 color;

out vec2 v_local;
out vec4 v_color;
flat out float v_half_size;

const vec2 corners[6] = vec2[6](
    vec2(-1.0, -1.0), vec2(1.0, -1.0), vec2(1.0, 1.0),
    vec2(-1.0, -1.0), vec2(1.0, 1.0), vec2(-1.0, 1.0)
);

// A quarter turn clockwise for a chart whose X axis runs down: (x, y) lands at (sum - y, x).
vec2 turned(vec2 point) {
    if (turn.x > 0.5) {
        return vec2(turn.y - point.y, point.x);
    }
    return point;
}

void main() {
    float half_size = marker_size * size_scale * 0.5;
    vec2 local = corners[gl_VertexID];
    vec2 pixel = marker_position * scale + offset + local * (half_size + 1.0);
    vec2 ndc = turned(pixel) / target_size * 2.0 - 1.0;

    gl_Position = vec4(ndc.x, -ndc.y, 0.0, 1.0);
    v_local = local * (1.0 + 1.0 / max(half_size, 0.001));
    v_color = color;
    v_half_size = half_size;
}
`,`#version 300 es
// Marker shapes and their inward borders as analytic signed distance fields, from marker.wgsl of the .NET version,
// so their edges stay smooth without MSAA.

precision highp float;
precision highp int;

layout(std140) uniform Params {
    vec2 target_size;
    float border_width;
    vec4 border_color;
    vec2 scale;
    vec2 offset;
    float size_scale;
    uint shape;
    vec4 unused_a;
    vec4 unused_b;
    vec4 unused_c;
    vec4 unused_d;
    vec4 turn;
};

in vec2 v_local;
in vec4 v_color;
flat in float v_half_size;

out vec4 fragment;

float box_distance(vec2 point, vec2 half_extent) {
    vec2 delta = abs(point) - half_extent;
    return length(max(delta, vec2(0.0))) + min(max(delta.x, delta.y), 0.0);
}

float plus_distance(vec2 point) {
    return min(box_distance(point, vec2(0.34, 1.0)), box_distance(point, vec2(1.0, 0.34)));
}

float triangle_distance(vec2 value) {
    float root_three = 1.7320508;
    vec2 point = vec2(abs(value.x) - 1.0, value.y + 0.57735027);
    if (point.x + root_three * point.y > 0.0) {
        point = vec2(point.x - root_three * point.y, -root_three * point.x - point.y) * 0.5;
    }
    point.x = point.x - clamp(point.x, -2.0, 0.0);
    return -length(point) * sign(point.y);
}

float shape_distance(vec2 point) {
    switch (shape) {
        case 0u: return length(point) - 1.0;
        case 1u: return box_distance(point, vec2(1.0));
        case 2u: return triangle_distance(vec2(point.x, -point.y));
        case 3u: return (abs(point.x) + abs(point.y) - 1.0) * 0.70710678;
        case 4u: return plus_distance(vec2(point.x + point.y, point.y - point.x) * 0.70710678);
        default: return plus_distance(point);
    }
}

void main() {
    if (v_half_size <= 0.0) {
        discard;
    }

    float distance_pixels = shape_distance(v_local) * v_half_size;
    float outer_coverage = clamp(0.5 - distance_pixels, 0.0, 1.0);
    float fill_coverage = clamp(0.5 - distance_pixels - border_width, 0.0, 1.0);
    float border_coverage = outer_coverage - fill_coverage;
    float alpha = v_color.a * fill_coverage + border_color.a * border_coverage;
    vec3 rgb = alpha > 0.0
        ? (v_color.rgb * v_color.a * fill_coverage + border_color.rgb * border_color.a * border_coverage) / alpha
        : vec3(0.0);
    fragment = vec4(rgb, alpha);
}
`,[{location:0,size:2,bytes:!1,offset:0},{location:1,size:1,bytes:!1,offset:8},{location:2,size:4,bytes:!0,offset:12}],16),text:t(`text`,`#version 300 es
// Instanced glyph quads, from text.wgsl of the .NET version.

precision highp float;
precision highp int;

layout(std140) uniform Params {
    vec2 target_size;
};

layout(location = 0) in vec2 glyph_position;
layout(location = 1) in vec2 glyph_size;
layout(location = 2) in vec2 uv_min;
layout(location = 3) in vec2 uv_max;
layout(location = 4) in vec4 color;
layout(location = 5) in float distance_scale;
layout(location = 6) in float rotation;
layout(location = 7) in vec2 pivot;

out vec2 v_uv;
out vec4 v_color;
flat out float v_distance_scale;

const vec2 corners[6] = vec2[6](
    vec2(0.0, 0.0), vec2(1.0, 0.0), vec2(1.0, 1.0),
    vec2(0.0, 0.0), vec2(1.0, 1.0), vec2(0.0, 1.0)
);

void main() {
    vec2 corner = corners[gl_VertexID];
    vec2 offset = glyph_position + glyph_size * corner - pivot;
    vec2 turn = vec2(cos(rotation), sin(rotation));
    vec2 position = pivot + vec2(offset.x * turn.x - offset.y * turn.y, offset.x * turn.y + offset.y * turn.x);
    vec2 ndc = position / target_size * 2.0 - 1.0;

    gl_Position = vec4(ndc.x, -ndc.y, 0.0, 1.0);
    v_uv = uv_min + (uv_max - uv_min) * corner;
    v_color = color;
    v_distance_scale = distance_scale;
}
`,`#version 300 es
// Glyphs sampled from a multi-channel signed distance field, from text.wgsl of the .NET version. The median of the
// channels restores sharp corners that a single distance channel would round off.

precision highp float;
precision highp int;
precision highp sampler2D;

uniform sampler2D atlas;

in vec2 v_uv;
in vec4 v_color;
flat in float v_distance_scale;

out vec4 fragment;

float median(float a, float b, float c) {
    return max(min(a, b), min(max(a, b), c));
}

// Bilinear in the shader: hardware filters differ in precision and the field amplifies every difference.
vec3 sample_atlas(vec2 uv) {
    ivec2 size = textureSize(atlas, 0);
    vec2 position = uv * vec2(size) - 0.5;
    ivec2 base = clamp(ivec2(floor(position)), ivec2(0), size - 1);
    ivec2 next = min(base + 1, size - 1);
    vec2 weight = clamp(position - vec2(base), vec2(0.0), vec2(1.0));

    vec3 upper = mix(texelFetch(atlas, base, 0).rgb, texelFetch(atlas, ivec2(next.x, base.y), 0).rgb, weight.x);
    vec3 lower = mix(texelFetch(atlas, ivec2(base.x, next.y), 0).rgb, texelFetch(atlas, next, 0).rgb, weight.x);
    return mix(upper, lower, weight.y);
}

// Small text gets slightly stronger strokes, as in text.wgsl: the em size in pixels is the distance scale times 5.
float embolden(float distance_scale) {
    float em_pixels = distance_scale * 5.0;
    return clamp((16.0 - em_pixels) / 8.0, 0.0, 1.0) * 0.15;
}

void main() {
    vec3 distance = sample_atlas(v_uv);
    float signed_distance = median(distance.r, distance.g, distance.b) - 0.5;
    float coverage = clamp(signed_distance * v_distance_scale + 0.5 + embolden(v_distance_scale), 0.0, 1.0);
    fragment = vec4(v_color.rgb, v_color.a * coverage);
}
`,u,52,[`atlas`]),raster:t(`raster`,`#version 300 es
// A texture of values on a rectangle, from raster.wgsl of the .NET version: six corners from the vertex index.

precision highp float;
precision highp int;

layout(std140) uniform Params {
    vec2 target_size;
    float is_interpolated;
    vec4 reduction;
    vec2 scale;
    vec2 offset;
    float is_log;
    uint row_shift;
    float value_min;
    float value_max;
    vec2 section_origin;
    vec2 section_size;
    vec4 missing_color;
    vec4 below_color;
    vec4 above_color;
    vec4 turn;
};

out vec2 v_section;

const vec2 corners[6] = vec2[6](
    vec2(0.0, 0.0), vec2(1.0, 0.0), vec2(1.0, 1.0),
    vec2(0.0, 0.0), vec2(1.0, 1.0), vec2(0.0, 1.0)
);

// A quarter turn clockwise for a chart whose X axis runs down: (x, y) lands at (sum - y, x).
vec2 turned(vec2 point) {
    if (turn.x > 0.5) {
        return vec2(turn.y - point.y, point.x);
    }
    return point;
}

void main() {
    vec2 corner = corners[gl_VertexID];
    vec2 position = offset + scale * corner;
    vec2 ndc = turned(position) / target_size * 2.0 - 1.0;

    gl_Position = vec4(ndc.x, -ndc.y, 0.0, 1.0);
    v_section = section_origin + section_size * corner;
}
`,`#version 300 es
// Values colored by a table, from raster.wgsl of the .NET version. texelFetch picks the nearest texel, as textureLoad
// does there. One change: the reduction reports whether it found a value instead of returning NaN, because GLSL
// compilers may assume there is no NaN.

precision highp float;
precision highp int;
precision highp sampler2D;

layout(std140) uniform Params {
    vec2 target_size;
    float is_interpolated;
    // x: 0 nearest, 1 mean, 2 maximum.
    vec4 reduction;
    vec2 scale;
    vec2 offset;
    float is_log;
    uint row_shift;
    float value_min;
    float value_max;
    vec2 section_origin;
    vec2 section_size;
    vec4 missing_color;
    // A negative alpha stands for the end of the table.
    vec4 below_color;
    vec4 above_color;
    vec4 turn;
};

uniform sampler2D values;
uniform sampler2D colormap;

in vec2 v_section;

out vec4 fragment;

vec4 table_color(float position) {
    int last = textureSize(colormap, 0).x - 1;
    int index = clamp(int(floor(position * float(last) + 0.5)), 0, last);
    return texelFetch(colormap, ivec2(index, 0), 0);
}

float load_value(ivec2 position, ivec2 size) {
    ivec2 texel = clamp(position, ivec2(0), size - 1);
    texel.y = int((uint(texel.y) + row_shift) % uint(size.y));
    return texelFetch(values, texel, 0).r;
}

// A comparison could be optimized away, because shaders may assume that there is no NaN.
bool is_nan(float value) {
    return (floatBitsToUint(value) & 0x7fffffffu) > 0x7f800000u;
}

// Reads up to this many texels per direction, spread over the pixel.
const int max_samples = 8;

bool reduce_value(vec2 section, ivec2 size, out float result) {
    vec2 footprint = abs(section_size) * vec2(size) / scale;
    ivec2 samples = clamp(ivec2(ceil(footprint)), ivec2(1), ivec2(max_samples));
    vec2 start = section * vec2(size) - footprint * 0.5;
    vec2 spacing = footprint / vec2(samples);
    float sum = 0.0;
    float highest = 0.0;
    int found = 0;
    for (int y = 0; y < max_samples; y++) {
        if (y >= samples.y) {
            break;
        }
        for (int x = 0; x < max_samples; x++) {
            if (x >= samples.x) {
                break;
            }
            vec2 position = start + (vec2(float(x), float(y)) + 0.5) * spacing;
            float value = load_value(ivec2(floor(position)), size);
            if (!is_nan(value)) {
                highest = found == 0 ? value : max(highest, value);
                sum += value;
                found += 1;
            }
        }
    }
    result = reduction.x > 1.5 ? highest : sum / float(max(found, 1));
    return found > 0;
}

vec4 colored(float value) {
    if (value < value_min || (is_log > 0.5 && value <= 0.0)) {
        return below_color.a >= 0.0 ? below_color : table_color(0.0);
    }
    if (value > value_max) {
        return above_color.a >= 0.0 ? above_color : table_color(1.0);
    }
    float position = (value - value_min) / (value_max - value_min);
    if (is_log > 0.5) {
        position = log(value / value_min) / log(value_max / value_min);
    }
    return table_color(position);
}

void main() {
    ivec2 size = textureSize(values, 0);
    if (is_interpolated > 0.5) {
        vec2 position = v_section * vec2(size) - 0.5;
        ivec2 cell = ivec2(floor(position));
        vec2 part = position - floor(position);
        float a = load_value(cell, size);
        float b = load_value(cell + ivec2(1, 0), size);
        float c = load_value(cell + ivec2(0, 1), size);
        float d = load_value(cell + ivec2(1, 1), size);
        if (is_nan(a) || is_nan(b) || is_nan(c) || is_nan(d)) {
            fragment = missing_color;
            return;
        }
        fragment = colored(mix(mix(a, b, part.x), mix(c, d, part.x), part.y));
        return;
    }

    float value;
    if (reduction.x > 0.5) {
        if (!reduce_value(v_section, size, value)) {
            fragment = missing_color;
            return;
        }
    } else {
        value = load_value(ivec2(floor(v_section * vec2(size))), size);
        if (is_nan(value)) {
            fragment = missing_color;
            return;
        }
    }
    fragment = colored(value);
}
`,[],0,[`values`,`colormap`]),image:t(`image`,`#version 300 es
// A texture on a rectangle, from image.wgsl of the .NET version: six corners from the vertex index.

precision highp float;

layout(std140) uniform Params {
    vec2 target_size;
    float width;
    vec4 color;
    vec2 scale;
    vec2 offset;
    // The fields of the other programs in between; the layout is shared.
    vec4 unused_a;
    vec4 unused_b;
    vec4 unused_c;
    vec4 unused_d;
    vec4 unused_e;
    vec4 turn;
};

out vec2 v_uv;

const vec2 corners[6] = vec2[6](
    vec2(0.0, 0.0), vec2(1.0, 0.0), vec2(1.0, 1.0),
    vec2(0.0, 0.0), vec2(1.0, 1.0), vec2(0.0, 1.0)
);

// A quarter turn clockwise for a chart whose X axis runs down: (x, y) lands at (sum - y, x).
vec2 turned(vec2 point) {
    if (turn.x > 0.5) {
        return vec2(turn.y - point.y, point.x);
    }
    return point;
}

void main() {
    vec2 corner = corners[gl_VertexID];
    vec2 position = offset + scale * corner;
    vec2 ndc = turned(position) / target_size * 2.0 - 1.0;

    gl_Position = vec4(ndc.x, -ndc.y, 0.0, 1.0);
    v_uv = corner;
}
`,`#version 300 es
// The pixels of an RGBA texture, from image.wgsl of the .NET version: texelFetch picks the nearest texel, as
// textureLoad does there.

precision highp float;
precision highp int;
precision highp sampler2D;

uniform sampler2D image;

in vec2 v_uv;
out vec4 color_out;

void main() {
    ivec2 size = textureSize(image, 0);
    ivec2 texel = clamp(ivec2(v_uv * vec2(size)), ivec2(0), size - 1);
    color_out = texelFetch(image, texel, 0);
}
`,[],0,[`image`])}}function f(e,t,n,r,i){e.bindBuffer(e.ARRAY_BUFFER,n);for(let n of t.attributes)e.vertexAttribPointer(n.location,n.size,n.bytes?e.UNSIGNED_BYTE:e.FLOAT,n.bytes,t.stride,r+n.offset),e.vertexAttribDivisor(n.location,+!!i)}function p(e,t,n,r){let i=e.createProgram(),a=[m(e,t,e.VERTEX_SHADER,n),m(e,t,e.FRAGMENT_SHADER,r)];for(let t of a)e.attachShader(i,t);e.linkProgram(i);for(let t of a)e.deleteShader(t);if(!e.getProgramParameter(i,e.LINK_STATUS)&&!e.isContextLost())throw Error(`The ${t} program does not link: ${e.getProgramInfoLog(i)??``}`);return i}function m(e,t,n,r){let i=e.createShader(n);if(!i)throw Error(`The ${t} shader cannot be created; the context may be lost.`);if(e.shaderSource(i,r),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS)&&!e.isContextLost()){let r=n===e.VERTEX_SHADER?`vertex`:`fragment`;throw Error(`The ${r} shader of ${t} does not compile: ${e.getShaderInfoLog(i)??``}`)}return i}let h=i.vertex|i.uniform|i.storage,g={rgba8unorm:4,r8unorm:1,r32float:4};function _(e,t){if(!e)throw RangeError(t)}var v=class{device;sizeInBytes;usage;buffer;target;disposed=!1;constructor(e,t,n){this.device=e,this.sizeInBytes=t,this.usage=n,_(Number.isInteger(t)&&t>0&&t%4==0,`A buffer needs a size above 0 and a multiple of 4, not ${String(t)}.`),_(t<=e.capabilities.maxBufferSize,`${String(t)} bytes exceed the largest buffer of the device, ${String(e.capabilities.maxBufferSize)}.`),_(n!==0&&(n&~h)===0,`The usage ${String(n)} is no combination of BufferUsage flags.`);let r=e.gl;this.target=n&i.vertex?r.ARRAY_BUFFER:r.UNIFORM_BUFFER,this.buffer=r.createBuffer(),r.bindBuffer(this.target,this.buffer),r.bufferData(this.target,t,r.STATIC_DRAW),r.bindBuffer(this.target,null)}write(e,t){this.ensureUsable(),_(Number.isInteger(e)&&e>=0&&e%4==0,`The offset must be a multiple of 4 from 0, not ${String(e)}.`),_(t.byteLength%4==0,`The data must be a multiple of 4 bytes long, not ${String(t.byteLength)}.`),_(e+t.byteLength<=this.sizeInBytes,`${String(t.byteLength)} bytes at ${String(e)} do not fit into ${String(this.sizeInBytes)}.`);let n=this.device.gl;n.bindBuffer(this.target,this.buffer),n.bufferSubData(this.target,e,t),n.bindBuffer(this.target,null),this.device.uploadedByteCount+=t.byteLength}dispose(){this.disposed||(this.disposed=!0,this.device.gl.deleteBuffer(this.buffer))}ensureUsable(){if(this.disposed)throw Error(`The buffer is disposed.`);this.device.ensureUsable()}};let y={rgba8unorm:{internal:32856,format:6408,type:5121},r8unorm:{internal:33321,format:6403,type:5121},r32float:{internal:33326,format:6403,type:5126}};var b=class{device;size;format;texture;disposed=!1;constructor(e,t,n){this.device=e,this.size=t,this.format=n;let r=e.capabilities.maxTextureDimension;_(Number.isInteger(t.width)&&Number.isInteger(t.height)&&t.width>0&&t.height>0&&t.width<=r&&t.height<=r,`A texture needs a size from 1 to ${String(r)} on each side, not ${String(t.width)} × ${String(t.height)}.`),_(n in g,`"${n}" is no texture format.`);let i=e.gl;this.texture=i.createTexture(),i.bindTexture(i.TEXTURE_2D,this.texture),i.texStorage2D(i.TEXTURE_2D,1,y[n].internal,t.width,t.height),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.bindTexture(i.TEXTURE_2D,null)}write(e){this.ensureUsable();let t=this.size.width*g[this.format];_(e.byteLength===t*this.size.height,`The texture takes ${String(t*this.size.height)} bytes, not ${String(e.byteLength)}.`),this.upload(0,this.size.height,e)}writeRow(e,t){this.ensureUsable();let n=this.size.width*g[this.format];_(Number.isInteger(e)&&e>=0&&e<this.size.height,`Row ${String(e)} is outside of 0..${String(this.size.height-1)}.`),_(t.byteLength===n,`A row takes ${String(n)} bytes, not ${String(t.byteLength)}.`),this.upload(e,1,t)}dispose(){this.disposed||(this.disposed=!0,this.device.gl.deleteTexture(this.texture))}ensureUsable(){if(this.disposed)throw Error(`The texture is disposed.`);this.device.ensureUsable()}upload(e,t,n){let r=this.device.gl,{format:i,type:a}=y[this.format],o=a===r.FLOAT?new Float32Array(n.buffer,n.byteOffset,n.byteLength/4):new Uint8Array(n.buffer,n.byteOffset,n.byteLength);r.bindTexture(r.TEXTURE_2D,this.texture),r.texSubImage2D(r.TEXTURE_2D,0,0,e,this.size.width,t,i,a,o),r.bindTexture(r.TEXTURE_2D,null),this.device.uploadedByteCount+=n.byteLength}},x;(function(e){e[e.Flat=0]=`Flat`,e[e.Polyline=1]=`Polyline`,e[e.Markers=2]=`Markers`,e[e.Glyphs=3]=`Glyphs`,e[e.Raster=4]=`Raster`,e[e.Image=5]=`Image`})(x||={});let S={nearest:0,mean:1,maximum:2},C={circle:0,square:1,triangle:2,diamond:3,cross:4,plus:5};var w=class{kind=x.Flat;first=0;count=0;buffer;texture;hasClip=!1;clipX=0;clipY=0;clipWidth=0;clipHeight=0;slot=0;width=0;red=0;green=0;blue=0;alpha=0;scaleX=1;scaleY=1;offsetX=0;offsetY=0;extra=0;extra2=0;turn;colormap;raster};let T=(...e)=>e.every(Number.isFinite),E=t;var D=class{device;target;programs;ops=[];opCount=0;slots=1;hasClear=!1;clearRed=0;clearGreen=0;clearBlue=0;clearAlpha=0;turn;vertexWords=/* @__PURE__ */ new Float32Array(3072);vertexColors=new Uint32Array(this.vertexWords.buffer);vertexCount=0;uniformFloats=/* @__PURE__ */ new Float32Array;uniformWords=/* @__PURE__ */ new Uint32Array;glyphWords=/* @__PURE__ */ new Float32Array(3328);glyphCount=0;glyphBuffer;glyphBufferSize=0;vertexBuffer;vertexBufferSize=0;uniformBuffer;uniformBufferSize=0;uniformStride;constructor(e){this.device=e;let t=e.gl;this.programs=d(t);let n=t.getParameter(t.UNIFORM_BUFFER_OFFSET_ALIGNMENT);this.uniformStride=Math.ceil(144/n)*n,this.glyphBuffer=t.createBuffer(),this.vertexBuffer=t.createBuffer(),this.uniformBuffer=t.createBuffer()}get isActive(){return this.target!==void 0}begin(e){if(e.size.width===0||e.size.height===0)throw RangeError(`A target without size gets no frames; stop drawing until it has one.`);return this.target=e,this.reset(),this.hasClear=!1,this.turn=void 0,this}clear(e){this.ensureRecording(),this.reset(),this.hasClear=!0,this.clearRed=e.r/255,this.clearGreen=e.g/255,this.clearBlue=e.b/255,this.clearAlpha=e.a/255}fillRectangle(e,t){if(this.ensureRecording(),!O(e))return;let n=e.x+e.width,r=e.y+e.height,i=E(t);this.beginTriangle(),this.vertex(e.x,e.y,i),this.vertex(n,e.y,i),this.vertex(n,r,i),this.beginTriangle(),this.vertex(e.x,e.y,i),this.vertex(n,r,i),this.vertex(e.x,r,i)}fillLinearGradient(e,t,n,r){if(this.ensureRecording(),!O(e))return;let i=e.x+e.width,a=e.y+e.height,o=E(t),s=E(n),c=r?o:s,l=r?s:o;this.beginTriangle(),this.vertex(e.x,e.y,o),this.vertex(i,e.y,c),this.vertex(i,a,s),this.beginTriangle(),this.vertex(e.x,e.y,o),this.vertex(i,a,s),this.vertex(e.x,a,l)}fillTriangle(e,t,n,r,i,a,o){if(this.ensureRecording(),T(e,t,n,r,i,a)){let s=E(o);this.beginTriangle(),this.vertex(e,t,s),this.vertex(n,r,s),this.vertex(i,a,s)}}fillMesh(e,t,n){this.ensureRecording();let i=Math.min(t,Math.floor(e.length/3)),a=i-i%3;if(a<=0)return;let o=this.nextOp(x.Flat);o.first=this.vertexCount,o.count=a,this.setClip(o,n),this.ensureVertices(a);let s=r(e),c=e.byteOffset/4;for(let t=0;t<a;t++)this.vertex(e[t*3],e[t*3+1],s[c+t*3+2])}drawTextPlaceholder(e,t){this.fillRectangle(e,t)}drawPolyline(e,t,n,r){this.ensureRecording();let i=this.vertexSource(e);if(n<2)return;N(e,t,n,8);let a=this.nextOp(x.Polyline);a.buffer=i,a.first=t,a.count=n,a.width=r.widthInPixels,k(a,r.color),a.scaleX=r.scaleX??1,a.scaleY=r.scaleY??1,a.offsetX=r.offsetX??0,a.offsetY=r.offsetY??0,a.extra=r.glowRadius??0,a.extra2=r.glowIntensity??0,a.slot=this.slots++,a.turn=this.turn,this.setClip(a,r.clip)}drawMarkers(e,t,n,r){this.ensureRecording();let i=this.vertexSource(e);if(n<1)return;N(e,t,n,16);let a=this.nextOp(x.Markers);a.buffer=i,a.first=t,a.count=n,a.width=r.borderWidthInPixels,k(a,r.borderColor),a.scaleX=r.scaleX??1,a.scaleY=r.scaleY??1,a.offsetX=r.offsetX??0,a.offsetY=r.offsetY??0,a.extra=r.sizeScale??1,a.extra2=C[r.shape],a.slot=this.slots++,a.turn=this.turn,this.setClip(a,r.clip)}drawGlyphs(e,t,n){this.ensureRecording(),this.textureSource(e);let i=Math.min(n,Math.floor(t.length/13));if(i<=0)return;let a=this.nextOp(x.Glyphs);a.texture=e,a.first=this.glyphCount,a.count=i;let o=(this.glyphCount+i)*13;if(o>this.glyphWords.length){let e=new Float32Array(Math.max(o,this.glyphWords.length*2));e.set(this.glyphWords.subarray(0,this.glyphCount*13)),this.glyphWords=e}let s=r(t),c=t.byteOffset/4,l=r(this.glyphWords),u=this.glyphCount*13;for(let e=0;e<i*13;e++)l[u+e]=s[c+e];this.glyphCount+=i}drawImage(e,t){if(this.ensureRecording(),this.textureSource(e),!(t.width>0&&t.height>0))return;let n=this.nextOp(x.Image);n.texture=e,n.scaleX=t.width,n.scaleY=t.height,n.offsetX=t.x,n.offsetY=t.y,n.slot=this.slots++,n.turn=this.turn}drawRaster(e,t,n,r){this.ensureRecording(),this.textureSource(e),this.textureSource(t);let i=this.nextOp(x.Raster);i.texture=e,i.colormap=t,i.raster=r,i.scaleX=n.width,i.scaleY=n.height,i.offsetX=n.x,i.offsetY=n.y,i.slot=this.slots++,i.turn=this.turn}setQuarterTurn(e){this.ensureRecording(),this.turn=e}submit(){this.ensureRecording();let e=this.target,t=this.device.gl;this.uploadVertices(),this.uploadGlyphs(),this.uploadUniforms(e),e.bind();let{width:n,height:r}=e.size;t.viewport(0,0,n,r),t.disable(t.SCISSOR_TEST),this.hasClear&&(t.clearColor(this.clearRed,this.clearGreen,this.clearBlue,this.clearAlpha),t.clear(t.COLOR_BUFFER_BIT)),t.enable(t.BLEND);for(let e=0;e<this.opCount;e++){let i=this.ops[e];t.bindBufferRange(t.UNIFORM_BUFFER,0,this.uniformBuffer,i.slot*this.uniformStride,144),i.hasClip&&(t.enable(t.SCISSOR_TEST),P(t,i,n,r)),this.draw(i),this.device.drawCallCount++,i.hasClip&&t.disable(t.SCISSOR_TEST)}t.bindVertexArray(null),t.useProgram(null),e.present(),this.finish()}dispose(){this.isActive&&this.finish()}release(){let e=this.device.gl;for(let t of Object.values(this.programs))e.deleteProgram(t.program),e.deleteVertexArray(t.vertexArray);e.deleteBuffer(this.glyphBuffer),e.deleteBuffer(this.vertexBuffer),e.deleteBuffer(this.uniformBuffer)}draw(e){let t=this.device.gl,n=this.programs;switch(j(t),e.kind){case x.Flat:this.use(n.flat),f(t,n.flat,this.vertexBuffer,0,!1),t.drawArrays(t.TRIANGLES,e.first,e.count);break;case x.Glyphs:this.use(n.text),M(t,0,e.texture),f(t,n.text,this.glyphBuffer,e.first*52,!0),t.drawArraysInstanced(t.TRIANGLES,0,6,e.count);break;case x.Raster:this.use(n.raster),M(t,0,e.texture),M(t,1,e.colormap),t.drawArrays(t.TRIANGLES,0,6);break;case x.Image:this.use(n.image),M(t,0,e.texture),t.drawArrays(t.TRIANGLES,0,6);break;case x.Markers:this.use(n.marker),f(t,n.marker,e.buffer,e.first*16,!0),t.drawArraysInstanced(t.TRIANGLES,0,6,e.count);break;default:this.drawPolylineOp(e)}}drawPolylineOp(e){let t=this.device.gl,n=e.first*8;e.extra>0&&(this.use(this.programs.glow),f(t,this.programs.glow,e.buffer,n,!0),t.blendEquation(t.MAX),t.blendFunc(t.ONE,t.ONE),t.drawArraysInstanced(t.TRIANGLES,0,6,e.count-1),this.device.drawCallCount++,j(t)),this.use(this.programs.polyline),f(t,this.programs.polyline,e.buffer,n,!0),t.drawArraysInstanced(t.TRIANGLES,0,6,e.count-1)}use(e){this.device.gl.useProgram(e.program),this.device.gl.bindVertexArray(e.vertexArray)}reset(){for(let e=0;e<this.opCount;e++){let t=this.ops[e];t.buffer=void 0,t.texture=void 0,t.colormap=void 0,t.raster=void 0}this.opCount=0,this.slots=1,this.vertexCount=0,this.glyphCount=0}finish(){this.reset(),this.target=void 0}nextOp(e){let t=this.ops[this.opCount];return t||(t=new w,this.ops.push(t)),this.opCount++,t.kind=e,t.slot=0,t.count=0,t.hasClip=!1,t.turn=void 0,t}beginTriangle(){let e=this.opCount>0?this.ops[this.opCount-1]:void 0,t=e?.kind===x.Flat&&!e.hasClip&&e.first+e.count===this.vertexCount,n=t?e:this.nextOp(x.Flat);t||(n.first=this.vertexCount),n.count+=3,this.ensureVertices(3)}vertex(e,t,n){let r=this.vertexCount*3;this.turn===void 0?(this.vertexWords[r]=e,this.vertexWords[r+1]=t):(this.vertexWords[r]=this.turn-t,this.vertexWords[r+1]=e),this.vertexColors[r+2]=n,this.vertexCount++}ensureVertices(e){let t=(this.vertexCount+e)*3;if(t>this.vertexWords.length){let e=new Float32Array(Math.max(t,this.vertexWords.length*2));e.set(this.vertexWords.subarray(0,this.vertexCount*3)),this.vertexWords=e,this.vertexColors=new Uint32Array(e.buffer)}}setClip(e,t){t&&(e.hasClip=!0,this.turn===void 0?(e.clipX=t.x,e.clipY=t.y,e.clipWidth=t.width,e.clipHeight=t.height):(e.clipX=this.turn-(t.y+t.height),e.clipY=t.x,e.clipWidth=t.height,e.clipHeight=t.width))}upload(e,t,n,r,i){let a=this.device.gl;a.bindBuffer(i,e);let o=t;return o<r&&(o=Math.max(r,o*2),a.bufferData(i,o,a.DYNAMIC_DRAW)),a.bufferSubData(i,0,n,0,r/4),a.bindBuffer(i,null),o}uploadGlyphs(){if(this.glyphCount>0){let e=this.device.gl,t=this.glyphCount*52;this.glyphBufferSize=this.upload(this.glyphBuffer,this.glyphBufferSize,this.glyphWords,t,e.ARRAY_BUFFER)}}uploadVertices(){if(this.vertexCount>0){let e=this.device.gl,t=this.vertexCount*12;this.vertexBufferSize=this.upload(this.vertexBuffer,this.vertexBufferSize,this.vertexWords,t,e.ARRAY_BUFFER)}}rasterUniforms(e,t){let n=this.uniformFloats;n[e+2]=+(t.isInterpolated===!0),n[e+4]=S[t.reduction??`nearest`],n[e+12]=+(t.isLogarithmic===!0),this.uniformWords[e+13]=t.rowShift??0,n[e+14]=t.minimum,n[e+15]=t.maximum,n[e+16]=t.sectionX??0,n[e+17]=t.sectionY??0,n[e+18]=t.sectionWidth??1,n[e+19]=t.sectionHeight??1,A(n,e+20,t.missingColor??{r:0,g:0,b:0,a:0}),A(n,e+24,t.belowColor),A(n,e+28,t.aboveColor)}uploadUniforms(e){let t=this.uniformStride/4,n=this.slots*t;this.uniformFloats.length<n&&(this.uniformFloats=new Float32Array(Math.max(n,this.uniformFloats.length*2)),this.uniformWords=new Uint32Array(this.uniformFloats.buffer));let r=this.uniformFloats,{width:i,height:a}=e.size;r.fill(0,0,n),r[0]=i,r[1]=a;for(let e=0;e<this.opCount;e++){let n=this.ops[e];n.kind!==x.Flat&&this.opUniforms(n,n.slot*t,i,a)}let o=this.device.gl;this.uniformBufferSize=this.upload(this.uniformBuffer,this.uniformBufferSize,r,this.slots*this.uniformStride,o.UNIFORM_BUFFER)}opUniforms(e,t,n,r){let i=this.uniformFloats;i[t]=n,i[t+1]=r,i[t+2]=e.width,i[t+4]=e.red,i[t+5]=e.green,i[t+6]=e.blue,i[t+7]=e.alpha,i[t+8]=e.scaleX,i[t+9]=e.scaleY,i[t+10]=e.offsetX,i[t+11]=e.offsetY,i[t+12]=e.extra,e.kind===x.Markers?this.uniformWords[t+13]=e.extra2:i[t+13]=e.extra2,e.kind===x.Raster&&e.raster&&this.rasterUniforms(t,e.raster),e.turn!==void 0&&(i[t+32]=1,i[t+33]=e.turn)}vertexSource(e){if(!(e instanceof v)||e.device!==this.device)throw TypeError(`The buffer belongs to another device.`);if((e.usage&i.vertex)===0)throw TypeError(`The buffer was not created for vertex data.`);return e.ensureUsable(),e.buffer}textureSource(e){if(!(e instanceof b)||e.device!==this.device)throw TypeError(`The texture belongs to another device.`);e.ensureUsable()}ensureRecording(){if(!this.target)throw Error(`The frame is not recording: it was submitted or disposed.`);this.target.ensureUsable()}};function O(e){return T(e.x,e.y,e.width,e.height)&&e.width>0&&e.height>0}function k(e,t){e.red=t.r/255,e.green=t.g/255,e.blue=t.b/255,e.alpha=t.a/255}function A(e,t,n){e[t]=n?n.r/255:-1,e[t+1]=n?n.g/255:-1,e[t+2]=n?n.b/255:-1,e[t+3]=n?n.a/255:-1}function j(e){e.blendEquation(e.FUNC_ADD),e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA)}function M(e,t,n){e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,n.texture)}function N(e,t,n,r){if(!Number.isInteger(t)||!Number.isInteger(n)||t<0||(t+n)*r>e.sizeInBytes)throw RangeError(`${String(n)} elements from ${String(t)} do not fit into a buffer of ${String(e.sizeInBytes)} bytes.`)}function P(e,t,n,r){let i=(e,t,n)=>Math.min(n,Math.max(t,e)),a=i(Math.floor(t.clipX),0,n),o=i(Math.floor(t.clipY),0,r),s=i(Math.ceil(t.clipX+t.clipWidth),a,n),c=i(Math.ceil(t.clipY+t.clipHeight),o,r);e.scissor(a,r-c,s-a,c-o)}var F=class{device;currentSize;currentDpiScale;disposed=!1;constructor(e,t,n){this.device=e,this.currentSize=t,this.currentDpiScale=n,I(t,e.capabilities.maxTextureDimension,!0)}get size(){return this.currentSize}get dpiScale(){return this.currentDpiScale}dispose(){this.disposed||(this.disposed=!0,this.release())}ensureUsable(){if(this.disposed)throw Error(`The render target is disposed.`);this.device.ensureUsable()}};function I(e,t,n){let r=+!n,i=e=>Number.isInteger(e)&&e>=r&&e<=t;if(!i(e.width)||!i(e.height))throw RangeError(`A target needs a size from ${String(r)} to ${String(t)} on each side, not ${String(e.width)} × ${String(e.height)}.`)}var L=class extends F{texture;framebuffer;constructor(e,t,n){super(e,t,n),I(t,e.capabilities.maxTextureDimension,!1);let r=e.gl;this.texture=r.createTexture(),r.bindTexture(r.TEXTURE_2D,this.texture),r.texStorage2D(r.TEXTURE_2D,1,r.RGBA8,t.width,t.height),r.bindTexture(r.TEXTURE_2D,null),this.framebuffer=r.createFramebuffer(),r.bindFramebuffer(r.FRAMEBUFFER,this.framebuffer),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,this.texture,0),r.bindFramebuffer(r.FRAMEBUFFER,null)}bind(){this.device.gl.bindFramebuffer(this.device.gl.FRAMEBUFFER,this.framebuffer)}present(){}readPixels(){this.ensureUsable();let e=this.device.gl,{width:t,height:n}=this.size,r=t*4,i=new Uint8Array(r*n);e.bindFramebuffer(e.FRAMEBUFFER,this.framebuffer),e.readPixels(0,0,t,n,e.RGBA,e.UNSIGNED_BYTE,i),e.bindFramebuffer(e.FRAMEBUFFER,null);let a=new Uint8Array(r*n);for(let e=0;e<n;e++)a.set(i.subarray((n-1-e)*r,(n-e)*r),e*r);return Promise.resolve(a)}release(){this.device.gl.deleteFramebuffer(this.framebuffer),this.device.gl.deleteTexture(this.texture)}},R=class extends F{canvas;context;constructor(e,t,n,r){super(e,n,r);let i=t.canvas,a=typeof i?.getContext==`function`?i.getContext(`bitmaprenderer`):null;if(!i||!a)throw TypeError(`The surface is no canvas that can show image bitmaps.`);this.canvas=i,this.context=a,this.applySize()}resize(e,t){this.ensureUsable(),I(e,this.device.capabilities.maxTextureDimension,!0),this.currentSize=e,this.currentDpiScale=t,this.applySize()}bind(){let e=this.device.canvas;e.width!==this.size.width&&(e.width=this.size.width),e.height!==this.size.height&&(e.height=this.size.height),this.device.gl.bindFramebuffer(this.device.gl.FRAMEBUFFER,null)}present(){let e=this.device.canvas;`transferToImageBitmap`in e&&this.context.transferFromImageBitmap(e.transferToImageBitmap())}release(){}applySize(){this.canvas.width!==this.size.width&&(this.canvas.width=this.size.width),this.canvas.height!==this.size.height&&(this.canvas.height=this.size.height)}};let z=2**31-4;function B(e={}){if(!e.canvas&&typeof OffscreenCanvas!=`function`)return;let t=e.canvas??new OffscreenCanvas(1,1),n=t.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:e.powerPreference??`high-performance`});if(!n)return;let r=n.getExtension(`WEBGL_debug_renderer_info`),i=String(n.getParameter(r?r.UNMASKED_RENDERER_WEBGL:n.RENDERER));return new V(n,t,{backendName:i===``?`WebGL 2`:`WebGL 2 (${i})`,supportsCompute:!1,maxBufferSize:z,maxTextureDimension:n.getParameter(n.MAX_TEXTURE_SIZE),maxSampleCount:n.getParameter(n.MAX_SAMPLES)})}var V=class{gl;canvas;capabilities;disposed=!1;lost;lostListeners=/* @__PURE__ */ new Set;reported=[];frame;drawCallCount=0;uploadedByteCount=0;constructor(e,t,n){this.gl=e,this.canvas=t,this.capabilities=n,e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.pixelStorei(e.PACK_ALIGNMENT,1),this.frame=new D(this),t.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.disposed||this.markLost(`The WebGL context was lost.`)})}get isLost(){return this.lost!==void 0}get lostReason(){return this.lost}get errors(){if(!this.disposed&&this.lost===void 0)for(let e=this.gl.getError();e!==this.gl.NO_ERROR;e=this.gl.getError())this.reported.length<20&&this.reported.push(`WebGL error 0x${e.toString(16)}`);return this.reported}onLost(e){return this.lost===void 0?(this.lostListeners.add(e),()=>this.lostListeners.delete(e)):(e(this.lost),()=>void 0)}simulateLoss(){this.ensureNotDisposed(),this.markLost(`The device loss was simulated.`),this.gl.getExtension(`WEBGL_lose_context`)?.loseContext()}createBuffer(e){return this.ensureUsable(),new v(this,e.sizeInBytes,e.usage)}createTexture(e){return this.ensureUsable(),new b(this,e.size,e.format)}createOffscreenTarget(e,t){return this.ensureUsable(),new L(this,e,t)}createSurfaceTarget(e,t,n){return this.ensureUsable(),new R(this,e,t,n)}beginFrame(e){if(this.ensureUsable(),!(e instanceof F)||e.device!==this)throw TypeError(`The target belongs to another device.`);if(this.frame.isActive)throw Error(`A frame is still being recorded; submit or dispose it first.`);return e.ensureUsable(),this.frame.begin(e)}async whenIdle(){if(this.ensureNotDisposed(),this.lost!==void 0)return;let e=this.gl,t=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);if(!t)e.finish();else{e.flush();try{for(;!this.isLost&&e.clientWaitSync(t,0,0)===e.TIMEOUT_EXPIRED;)await new Promise(e=>setTimeout(e,1))}finally{e.deleteSync(t)}}}dispose(){this.disposed||(this.lost===void 0&&this.frame.release(),this.disposed=!0,this.lostListeners.clear(),this.gl.getExtension(`WEBGL_lose_context`)?.loseContext())}ensureUsable(){if(this.ensureNotDisposed(),this.lost!==void 0)throw new e(this.lost)}ensureNotDisposed(){if(this.disposed)throw Error(`The render device is disposed.`)}markLost(e){if(this.lost!==void 0)return;this.lost=e;let t=[...this.lostListeners];this.lostListeners.clear();for(let n of t)n(e)}};c(globalThis,()=>Promise.resolve(B()))})();