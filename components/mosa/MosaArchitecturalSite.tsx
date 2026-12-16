import * as React from "react";
import { addPropertyControls, ControlType } from "framer";

type Layout = "Island" | "L-shape" | "Galley";
type Finish = "Walnut" | "Chalk" | "Limestone";
type Config = {
  width: number;
  depth: number;
  layout: Layout;
  finish: Finish;
  brass: boolean;
  sink: boolean;
  hob: boolean;
};
type Unit = {
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  tall?: boolean;
  island?: boolean;
};
interface Props {
  style?: React.CSSProperties;
  heroImage?: string;
  supportingImage?: string;
  furnitureImage?: string;
  contactEmail?: string;
  title?: string;
  ink?: string;
  paper?: string;
  accent?: string;
}
const HERO =
  "https://framerusercontent.com/images/LHkKwacrTfyKJk4TrjMhOcMbkro.png";
const SPACES =
  "https://framerusercontent.com/images/O7y53TxWyv0f5yQdFw51NkyQIw.png";
const FURNITURE = "https://framerusercontent.com/images/xvablJWBHC24zWOW7c0nn8lbw.png";
const MATERIALS =
  "https://framerusercontent.com/images/1qBgNach1qOaxkVxAhCOaoIeYQ.png";
const FINISHES: { name: Finish; color: string; position: string }[] = [
  { name: "Walnut", color: "#8b603f", position: "0% 50%" },
  { name: "Chalk", color: "#e6decd", position: "50% 50%" },
  { name: "Limestone", color: "#c9b898", position: "100% 50%" },
];
function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg
      width="23"
      height="18"
      viewBox="0 0 24 18"
      fill="none"
      aria-hidden="true"
      style={{ transform: back ? "rotate(180deg)" : undefined }}
    >
      <path d="M2 9h19M14 2l7 7-7 7" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
function unitsFor(c: Config): Unit[] {
  const units: Unit[] = [],
    span = c.width - 0.78,
    n = Math.max(3, Math.floor(span / 0.6)),
    module = span / n;
  for (let i = 0; i < n; i++)
    units.push({
      x: 0.08 + (i + 0.5) * module,
      z: 0.32,
      w: module - 0.015,
      d: 0.61,
      h: 0.87,
    });
  units.push({
    x: c.width - 0.34,
    z: 0.34,
    w: 0.62,
    d: 0.64,
    h: 2.28,
    tall: true,
  });
  if (c.layout === "L-shape") {
    const n2 = Math.max(2, Math.floor((c.depth - 1) / 0.6)),
      run = c.depth - 1;
    for (let i = 0; i < n2; i++)
      units.push({
        x: 0.32,
        z: 0.75 + ((i + 0.5) * run) / n2,
        w: 0.61,
        d: run / n2 - 0.015,
        h: 0.87,
      });
  }
  if (c.layout === "Galley") {
    const n2 = Math.max(3, Math.floor((c.width - 0.6) / 0.6)),
      run = c.width - 0.6;
    for (let i = 0; i < n2; i++)
      units.push({
        x: 0.3 + ((i + 0.5) * run) / n2,
        z: c.depth - 0.33,
        w: run / n2 - 0.015,
        d: 0.61,
        h: 0.87,
      });
  }
  if (c.layout === "Island")
    units.push({
      x: c.width / 2,
      z: c.depth * 0.59,
      w: Math.max(0.7, Math.min(2.1, c.width - 2)),
      d: 0.85,
      h: 0.87,
      island: true,
    });
  return units;
}
function Plan2D({
  config,
  planRef,
}: {
  config: Config;
  planRef?: React.Ref<SVGSVGElement>;
}) {
  const id = React.useId().replace(/:/g, ""),
    pad = 80,
    scale = Math.min(620 / config.width, 400 / config.depth),
    w = config.width * scale,
    d = config.depth * scale,
    x = (800 - w) / 2,
    y = (560 - d) / 2 + 10;
  const finish = FINISHES.find((f) => f.name === config.finish)!;
  return (
    <svg
      ref={planRef}
      className="mosa-plan-svg"
      viewBox="0 0 800 560"
      width="800"
      height="560"
      role="img"
      aria-label={`${config.width.toFixed(2)} by ${config.depth.toFixed(2)} metre ${config.layout} kitchen plan, ${config.finish} finish`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>Mosa Cucina — illustrative room plan</title>
      <defs>
        <pattern
          id={`grid${id}`}
          width={scale / 2}
          height={scale / 2}
          patternUnits="userSpaceOnUse"
        >
          <path
            d={`M ${scale / 2} 0 H0 V${scale / 2}`}
            fill="none"
            stroke="#343d2b"
            strokeOpacity=".09"
            strokeWidth=".7"
          />
        </pattern>
        <marker
          id={`arr${id}`}
          viewBox="0 0 8 8"
          refX="4"
          refY="4"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M8 0 0 4l8 4" fill="none" stroke="#657144" strokeWidth="1" />
        </marker>
      </defs>
      <rect width="800" height="560" fill="#f6f2e9" />
      <rect
        x={x}
        y={y}
        width={w}
        height={d}
        fill={`url(#grid${id})`}
        stroke="#343d2b"
        strokeWidth="7"
      />
      <g
        fill={finish.color}
        fillOpacity=".55"
        stroke="#343d2b"
        strokeWidth="1.3"
      >
        {unitsFor(config).map((u, i) => (
          <g key={i}>
            <rect
              x={x + (u.x - u.w / 2) * scale}
              y={y + (u.z - u.d / 2) * scale}
              width={u.w * scale}
              height={u.d * scale}
            />
            {u.tall && (
              <path
                d={`M${x + (u.x - u.w / 2) * scale} ${y + (u.z - u.d / 2) * scale}l${u.w * scale} ${u.d * scale}m0 ${-u.d * scale}l${-u.w * scale} ${u.d * scale}`}
                strokeDasharray="4 4"
              />
            )}
          </g>
        ))}
      </g>
      {config.sink && (
        <g stroke="#343d2b" fill="#f6f2e9" strokeWidth="1.3">
          <rect
            x={x + config.width * 0.3 * scale - 23}
            y={y + 0.12 * scale}
            width="46"
            height="30"
            rx="3"
          />
          <path
            d={`M${x + config.width * 0.3 * scale} ${y + 0.12 * scale + 4}v-12q0-7 7-7`}
            fill="none"
          />
        </g>
      )}
      {config.hob && (
        <g
          stroke="#343d2b"
          fill="#ebe6dc"
          strokeWidth="1.1"
          transform={`translate(${x + config.width * 0.64 * scale - 23} ${y + 0.1 * scale})`}
        >
          <rect width="46" height="33" />
          {[
            [12, 9],
            [33, 9],
            [12, 25],
            [33, 25],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="5.5" />
          ))}
        </g>
      )}
      <path
        d={`M${x + 3} ${y + d - 0.82 * scale}v${0.82 * scale - 3}h${0.78 * scale}`}
        stroke="#f6f2e9"
        strokeWidth="9"
        fill="none"
      />
      <path
        d={`M${x + 2} ${y + d}h${0.78 * scale}M${x + 0.78 * scale} ${y + d}a${0.78 * scale} ${0.78 * scale} 0 0 0 ${-0.78 * scale} ${-0.78 * scale}`}
        stroke="#343d2b"
        strokeWidth="1"
        fill="none"
      />
      <g stroke="#657144" strokeWidth="1" fill="none">
        <path
          d={`M${x} ${y - 25}H${x + w}`}
          markerStart={`url(#arr${id})`}
          markerEnd={`url(#arr${id})`}
        />
        <path d={`M${x} ${y - 15}v-22m${w} 0v22`} />
        <path
          d={`M${x - 26} ${y}V${y + d}`}
          markerStart={`url(#arr${id})`}
          markerEnd={`url(#arr${id})`}
        />
        <path d={`M${x - 15} ${y}h-22m0 ${d}h22`} />
      </g>
      <g
        fill="#98452f"
        fontFamily="Onest, sans-serif"
        fontSize="15"
        textAnchor="middle"
      >
        <text x={x + w / 2} y={y - 35}>
          {Math.round(config.width * 1000).toLocaleString("en-US")} mm
        </text>
        <text transform={`translate(${x - 39} ${y + d / 2}) rotate(-90)`}>
          {Math.round(config.depth * 1000).toLocaleString("en-US")} mm
        </text>
      </g>
      <text
        x={x + w}
        y={y + d + 34}
        textAnchor="end"
        fill="#536473"
        fontFamily="Onest, sans-serif"
        fontSize="12"
      >
        {config.layout} · {(config.width * config.depth).toFixed(1)} m² ·
        concept plan
      </text>
    </svg>
  );
}
function rgb(hex: string): number[] {
  const n = parseInt(hex.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}
function geometry(c: Config): Float32Array {
  const data: number[] = [],
    wood = rgb(FINISHES.find((f) => f.name === c.finish)!.color),
    stone = rgb("#d9cdb9"),
    metal = rgb(c.brass ? "#b3a17c" : "#354149");
  function box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    color: number[],
  ) {
    x -= c.width / 2;
    z -= c.depth / 2;
    const a = x - w / 2,
      b = x + w / 2,
      l = y - h / 2,
      t = y + h / 2,
      k = z - d / 2,
      f = z + d / 2;
    const faces = [
      [
        [a, l, f],
        [b, l, f],
        [b, t, f],
        [a, t, f],
        [0, 0, 1],
      ],
      [
        [b, l, k],
        [a, l, k],
        [a, t, k],
        [b, t, k],
        [0, 0, -1],
      ],
      [
        [b, l, f],
        [b, l, k],
        [b, t, k],
        [b, t, f],
        [1, 0, 0],
      ],
      [
        [a, l, k],
        [a, l, f],
        [a, t, f],
        [a, t, k],
        [-1, 0, 0],
      ],
      [
        [a, t, f],
        [b, t, f],
        [b, t, k],
        [a, t, k],
        [0, 1, 0],
      ],
      [
        [a, l, k],
        [b, l, k],
        [b, l, f],
        [a, l, f],
        [0, -1, 0],
      ],
    ];
    for (const face of faces)
      for (const i of [0, 1, 2, 0, 2, 3])
        data.push(...face[i], ...face[4], ...color);
  }
  box(
    c.width / 2,
    -0.06,
    c.depth / 2,
    c.width + 0.08,
    0.12,
    c.depth + 0.08,
    rgb("#dfd3c0"),
  );
  box(c.width / 2, 1.36, -0.07, c.width + 0.18, 2.72, 0.12, rgb("#eee6d8"));
  box(-0.07, 1.36, c.depth / 2, 0.12, 2.72, c.depth, rgb("#e9e0d1"));
  for (const u of unitsFor(c)) {
    box(u.x, 0.035, u.z, u.w + 0.07, 0.03, u.d + 0.07, rgb("#b9ab96"));
    box(u.x, u.h / 2 + 0.05, u.z, u.w, u.h, u.d, wood);
    if (!u.tall)
      box(u.x, u.h + 0.075, u.z, u.w + 0.035, 0.055, u.d + 0.06, stone);
    const side = c.layout === "L-shape" && u.x < 0.34 && u.z > 0.7;
    if (side) {
      box(
        u.x + u.w / 2 + 0.008,
        u.h / 2 + 0.05,
        u.z,
        0.018,
        u.h - 0.07,
        u.d - 0.045,
        wood,
      );
      box(
        u.x + u.w / 2 + 0.025,
        u.h - 0.09,
        u.z,
        0.025,
        0.025,
        Math.min(0.22, u.d * 0.5),
        metal,
      );
    } else {
      box(
        u.x,
        u.h / 2 + 0.05,
        u.z + u.d / 2 + 0.008,
        u.w - 0.04,
        u.h - 0.07,
        0.018,
        wood,
      );
      box(
        u.x,
        u.tall ? 1.15 : u.h - 0.09,
        u.z + u.d / 2 + 0.025,
        Math.min(0.23, u.w * 0.5),
        0.022,
        0.025,
        metal,
      );
    }
    if (u.island) {
      box(
        u.x,
        u.h / 2 + 0.05,
        u.z - u.d / 2 - 0.01,
        u.w - 0.035,
        u.h - 0.07,
        0.02,
        wood,
      );
      for (const sx of [-0.65, 0.65])
        if (Math.abs(sx) < u.w / 2) {
          const cx = u.x + sx,
            cz = u.z + 0.88;
          box(cx, 0.48, cz, 0.37, 0.06, 0.37, rgb("#75543b"));
          for (const lx of [-0.13, 0.13])
            for (const lz of [-0.13, 0.13])
              box(cx + lx, 0.23, cz + lz, 0.035, 0.46, 0.035, rgb("#514738"));
        }
    }
  }
  const count = Math.max(2, Math.floor((c.width - 1.2) / 0.65)),
    ww = (c.width - 1.25) / count;
  for (let i = 0; i < count; i++) {
    const x = 0.1 + (i + 0.5) * ww;
    box(x, 1.94, 0.2, ww - 0.02, 0.68, 0.35, wood);
    box(x, 1.94, 0.385, ww - 0.055, 0.65, 0.018, wood);
  }
  if (c.sink) {
    const x = c.width * 0.3;
    box(x, 0.976, 0.32, 0.51, 0.02, 0.4, rgb("#b8b9af"));
    box(x, 0.988, 0.32, 0.42, 0.012, 0.31, rgb("#646e70"));
    box(x, 1.12, 0.1, 0.025, 0.28, 0.025, metal);
    box(x, 1.25, 0.19, 0.025, 0.025, 0.2, metal);
  }
  if (c.hob) {
    const x = c.width * 0.64;
    box(x, 0.981, 0.32, 0.57, 0.025, 0.46, rgb("#26343a"));
    for (const dx of [-0.16, 0.16])
      for (const dz of [-0.12, 0.12])
        box(x + dx, 0.998, 0.32 + dz, 0.12, 0.009, 0.105, rgb("#53616a"));
  }
  return new Float32Array(data);
}
function perspective(aspect: number): Float32Array {
  const f = 1 / Math.tan(Math.PI / 8),
    n = 0.1,
    z = 80;
  return new Float32Array([
    f / aspect,
    0,
    0,
    0,
    0,
    f,
    0,
    0,
    0,
    0,
    (z + n) / (n - z),
    -1,
    0,
    0,
    (2 * z * n) / (n - z),
    0,
  ]);
}
function lookAt(eye: number[], target: number[]): Float32Array {
  const norm = (a: number[]) => {
      const l = Math.hypot(...a);
      return a.map((x) => x / l);
    },
    cross = (a: number[], b: number[]) => [
      a[1] * b[2] - a[2] * b[1],
      a[2] * b[0] - a[0] * b[2],
      a[0] * b[1] - a[1] * b[0],
    ],
    dot = (a: number[], b: number[]) => a.reduce((s, x, i) => s + x * b[i], 0);
  const z = norm(eye.map((v, i) => v - target[i])),
    x = norm(cross([0, 1, 0], z)),
    y = cross(z, x);
  return new Float32Array([
    x[0],
    y[0],
    z[0],
    0,
    x[1],
    y[1],
    z[1],
    0,
    x[2],
    y[2],
    z[2],
    0,
    -dot(x, eye),
    -dot(y, eye),
    -dot(z, eye),
    1,
  ]);
}
function multiply(a: Float32Array, b: Float32Array): Float32Array {
  const o = new Float32Array(16);
  for (let col = 0; col < 4; col++)
    for (let row = 0; row < 4; row++)
      for (let k = 0; k < 4; k++)
        o[col * 4 + row] += a[k * 4 + row] * b[col * 4 + k];
  return o;
}
function Kitchen3D({ config }: { config: Config }) {
  const canvas = React.useRef<HTMLCanvasElement>(null),
    controls = React.useRef<(action: string) => void>(() => {}),
    [status, setStatus] = React.useState("loading");
  React.useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const gl = el.getContext("webgl", {
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true,
    });
    if (!gl) {
      setStatus("unavailable");
      return;
    }
    const shaders: WebGLShader[] = [];
    const program = gl.createProgram()!;
    let disposed = false;
    try {
      const compile = (type: number, source: string) => {
        const s = gl.createShader(type)!;
        gl.shaderSource(s, source);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
          throw new Error("shader");
        shaders.push(s);
        gl.attachShader(program, s);
      };
      compile(
        gl.VERTEX_SHADER,
        "attribute vec3 aPosition;attribute vec3 aNormal;attribute vec3 aColor;uniform mat4 uVP;varying vec3 vNormal;varying vec3 vColor;varying vec3 vPosition;void main(){vNormal=aNormal;vColor=aColor;vPosition=aPosition;gl_Position=uVP*vec4(aPosition,1.0);}",
      );
      compile(
        gl.FRAGMENT_SHADER,
        "precision mediump float;varying vec3 vNormal;varying vec3 vColor;varying vec3 vPosition;uniform vec3 uEye;void main(){vec3 n=normalize(vNormal);vec3 l=normalize(vec3(-0.6,1.0,0.7));float diff=max(dot(n,l),0.0);vec3 view=normalize(uEye-vPosition);float shine=pow(max(dot(reflect(-l,n),view),0.0),36.0)*0.07;gl_FragColor=vec4(vColor*(0.62+0.38*diff)+shine,1.0);}",
      );
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS))
        throw new Error("link");
      gl.useProgram(program);
      const buffer = gl.createBuffer()!,
        data = geometry(config);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      for (const [name, offset] of [
        ["aPosition", 0],
        ["aNormal", 12],
        ["aColor", 24],
      ] as const) {
        const loc = gl.getAttribLocation(program, name);
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 3, gl.FLOAT, false, 36, offset);
      }
      const vp = gl.getUniformLocation(program, "uVP"),
        eyeLoc = gl.getUniformLocation(program, "uEye");
      let yaw = 0.62,
        pitch = 0.65,
        zoom = 1,
        lastX = 0,
        lastY = 0,
        dragging = false;
      const draw = () => {
        if (disposed) return;
        const rect = el.getBoundingClientRect(),
          dpr = Math.min(window.devicePixelRatio || 1, 2),
          w = Math.max(1, Math.round(rect.width * dpr)),
          h = Math.max(1, Math.round(rect.height * dpr));
        if (el.width !== w || el.height !== h) {
          el.width = w;
          el.height = h;
        }
        gl.viewport(0, 0, w, h);
        gl.clearColor(0.965, 0.952, 0.925, 1);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.enable(gl.DEPTH_TEST);
        const distance =
            (Math.max(config.width, config.depth) *
              1.8 *
              Math.max(1, 1.05 / (w / h))) /
            zoom,
          target = [0, 0.9, 0],
          eye = [
            Math.sin(yaw) * Math.cos(pitch) * distance,
            Math.sin(pitch) * distance + 0.9,
            Math.cos(yaw) * Math.cos(pitch) * distance,
          ];
        gl.uniformMatrix4fv(
          vp,
          false,
          multiply(perspective(w / h), lookAt(eye, target)),
        );
        gl.uniform3fv(eyeLoc, new Float32Array(eye));
        gl.drawArrays(gl.TRIANGLES, 0, data.length / 9);
      };
      controls.current = (a) => {
        if (a === "reset") {
          yaw = 0.62;
          pitch = 0.65;
          zoom = 1;
        } else if (a === "in") zoom = Math.min(1.7, zoom + 0.12);
        else if (a === "out") zoom = Math.max(0.65, zoom - 0.12);
        else if (a === "left") yaw -= 0.15;
        else if (a === "right") yaw += 0.15;
        else if (a === "up") pitch = Math.min(1.3, pitch + 0.12);
        else if (a === "down") pitch = Math.max(0.18, pitch - 0.12);
        draw();
      };
      const down = (e: PointerEvent) => {
        dragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
        el.setPointerCapture(e.pointerId);
        el.focus();
      };
      const move = (e: PointerEvent) => {
        if (!dragging) return;
        yaw -= (e.clientX - lastX) * 0.007;
        pitch = Math.max(
          0.18,
          Math.min(1.3, pitch + (e.clientY - lastY) * 0.005),
        );
        lastX = e.clientX;
        lastY = e.clientY;
        draw();
      };
      const up = () => {
          dragging = false;
        },
        key = (e: KeyboardEvent) => {
          const map: Record<string, string> = {
            ArrowLeft: "left",
            ArrowRight: "right",
            ArrowUp: "up",
            ArrowDown: "down",
            "+": "in",
            "=": "in",
            "-": "out",
            Home: "reset",
          };
          if (map[e.key]) {
            e.preventDefault();
            controls.current(map[e.key]);
          }
        },
        lost = (e: Event) => {
          e.preventDefault();
          setStatus("unavailable");
        };
      el.addEventListener("pointerdown", down);
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerup", up);
      el.addEventListener("pointercancel", up);
      el.addEventListener("keydown", key);
      el.addEventListener("webglcontextlost", lost);
      const ro = new ResizeObserver(draw);
      ro.observe(el);
      draw();
      setStatus("ready");
      return () => {
        disposed = true;
        ro.disconnect();
        el.removeEventListener("pointerdown", down);
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerup", up);
        el.removeEventListener("pointercancel", up);
        el.removeEventListener("keydown", key);
        el.removeEventListener("webglcontextlost", lost);
        gl.deleteBuffer(buffer);
        shaders.forEach((s) => gl.deleteShader(s));
        gl.deleteProgram(program);
        controls.current = () => {};
      };
    } catch {
      setStatus("unavailable");
      shaders.forEach((s) => gl.deleteShader(s));
      gl.deleteProgram(program);
    }
  }, [config]);
  return (
    <div className="mosa-three">
      <canvas
        ref={canvas}
        tabIndex={0}
        role="img"
        aria-label={`Interactive 3D ${config.layout} kitchen, ${config.width.toFixed(1)} by ${config.depth.toFixed(1)} metres. Drag to orbit. Arrow keys rotate; plus and minus zoom; Home resets.`}
        style={{ opacity: status === "ready" ? 1 : 0 }}
      />
      {status !== "ready" && (
        <div className="mosa-scene-fallback">
          <Plan2D config={config} />
          <p role="status">
            {status === "loading"
              ? "Preparing your 3D view…"
              : "3D is unavailable in this browser. Your live 2D plan is shown."}
          </p>
        </div>
      )}
      <div className="mosa-camera-tools">
        <button
          type="button"
          onClick={() => controls.current("left")}
          aria-label="Rotate view left"
        >
          <Arrow back />
        </button>
        <button
          type="button"
          onClick={() => controls.current("in")}
          aria-label="Zoom in"
        >
          +
        </button>
        <button
          type="button"
          onClick={() => controls.current("out")}
          aria-label="Zoom out"
        >
          −
        </button>
        <button type="button" onClick={() => controls.current("reset")}>
          Reset view
        </button>
        <button
          type="button"
          onClick={() => controls.current("right")}
          aria-label="Rotate view right"
        >
          <Arrow />
        </button>
      </div>
      <p className="mosa-view-help">
        Drag to look around · keyboard arrows to rotate
      </p>
    </div>
  );
}
/** @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function MosaArchitecturalSite({
  style,
  heroImage = HERO,
  supportingImage = SPACES,
  furnitureImage = FURNITURE,
  contactEmail = "hello@mosacusina.com",
  title = "Kitchens, dressing\nrooms and furniture\nfor your space.",
  ink = "#1c2417",
  paper = "#efede6",
  accent = "#4b5b30",
}: Props) {
  const [width, setWidth] = React.useState("4800"),
    [depth, setDepth] = React.useState("3200"),
    [layout, setLayout] = React.useState<Layout>("Island"),
    [finish, setFinish] = React.useState<Finish>("Walnut"),
    [brass, setBrass] = React.useState(true),
    [sink, setSink] = React.useState(true),
    [hob, setHob] = React.useState(true),
    [view, setView] = React.useState<"2D" | "3D">("3D"),
    [intent, setIntent] = React.useState("Discuss a project"),
    [audience, setAudience] = React.useState("For my home"),
    [includePlan, setIncludePlan] = React.useState(false),
    [draft, setDraft] = React.useState(""),
    [errors, setErrors] = React.useState<Record<string, string>>({}),
    [downloadStatus, setDownloadStatus] = React.useState(""),
    [exportHref, setExportHref] = React.useState("");
  heroImage = heroImage || HERO;
  supportingImage = supportingImage || SPACES;
  furnitureImage = furnitureImage || FURNITURE;
  const rootRef = React.useRef<HTMLDivElement>(null),
    planner = React.useRef<HTMLElement>(null),
    contact = React.useRef<HTMLElement>(null),
    widthInput = React.useRef<HTMLInputElement>(null),
    planRef = React.useRef<SVGSVGElement>(null),
    formRef = React.useRef<HTMLFormElement>(null);
  const widthNumber = Number(width),
    depthNumber = Number(depth),
    dimensionsValid =
      width !== "" &&
      depth !== "" &&
      widthNumber >= 2600 &&
      widthNumber <= 8000 &&
      depthNumber >= 2600 &&
      depthNumber <= 7000;
  const config = React.useMemo<Config>(
    () => ({
      width: Math.max(2.6, Math.min(8, (Number(width) || 4800) / 1000)),
      depth: Math.max(2.6, Math.min(7, (Number(depth) || 3200) / 1000)),
      layout,
      finish,
      brass,
      sink,
      hob,
    }),
    [width, depth, layout, finish, brass, sink, hob],
  );
  const islandAvailable = config.width >= 3.6 && config.depth >= 3.1;
  React.useEffect(() => {
    setExportHref("");
    setDownloadStatus("");
    setDraft("");
  }, [config]);
  const summary = `Room ${widthNumber || 4800} × ${depthNumber || 3200} mm; ${layout}; ${finish}; ${brass ? "brass" : "graphite"} handles; ${sink ? "sink" : "no sink"}; ${hob ? "cooktop" : "no cooktop"}. Illustrative concept only.`;
  function handleAnchor(event: React.MouseEvent<HTMLDivElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    const a = (event.target as Element).closest('a[href^="#mosa-"]');
    const href = a?.getAttribute("href");
    const target = href ? rootRef.current?.querySelector(href) : null;
    if (target) {
      event.preventDefault();
      if (target instanceof HTMLElement) {
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
      target.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "start",
      });
    }
  }
  function startPlan() {
    planner.current?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
    widthInput.current?.focus({ preventScroll: true });
  }
  function enquire(
    nextIntent: string,
    nextAudience?: string,
    withPlan = false,
  ) {
    setIntent(nextIntent);
    if (nextAudience) setAudience(nextAudience);
    setIncludePlan(withPlan);
    setDraft("");
    formRef.current?.querySelector<HTMLInputElement>('[name="name"]')?.focus({ preventScroll: true });
    contact.current?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
  }
  function setDimension(which: "width" | "depth", value: string) {
    (which === "width" ? setWidth : setDepth)(value);
    if (
      layout === "Island" &&
      value !== "" &&
      ((which === "width" && Number(value) < 3600) ||
        (which === "depth" && Number(value) < 3100))
    )
      setLayout("L-shape");
    setDraft("");
  }
  function downloadPlan() {
    if (!dimensionsValid) return;
    const el = planRef.current;
    if (!el) return;
    const xml = new XMLSerializer().serializeToString(el),
      url = URL.createObjectURL(new Blob([xml], { type: "image/svg+xml" })),
      a = document.createElement("a");
    a.href = url;
    a.download = "mosa-room-plan.svg";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setExportHref(
      `data:image/svg+xml;charset=utf-8,${encodeURIComponent(xml)}`,
    );
    setDownloadStatus("Plan export prepared. If the download doesn’t start, ");
  }
  function prepareMessage(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget),
      name = String(data.get("name") || "").trim(),
      email = String(data.get("email") || "").trim(),
      message = String(data.get("message") || "").trim(),
      next: Record<string, string> = {};
    if (!name) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = "Enter a valid email address.";
    if (!message) next.message = "Tell us a little about your project.";
    if (includePlan && !dimensionsValid)
      next.plan = "Enter valid room dimensions or remove the plan summary.";
    setErrors(next);
    if (Object.keys(next).length) {
      setDraft("");
      const first = e.currentTarget.querySelector(
        `[name="${Object.keys(next)[0]}"]`,
      ) as HTMLElement | null;
      first?.focus();
      return;
    }
    const body = `Hello Mosa Cucina,\n\n${message}\n\nRequest: ${intent}\nAudience: ${audience}\nName: ${name}\nEmail: ${email}${includePlan ? `\n\nMy concept plan:\n${summary}` : ""}`;
    setDraft(
      `mailto:${contactEmail}?subject=${encodeURIComponent(`Mosa Cucina — ${intent}`)}&body=${encodeURIComponent(body)}`,
    );
  }
  const inputPair = (hero = false) => (
    <div className={`mosa-dimension-pair ${hero ? "hero-pair" : ""}`}>
      <label>
        Width <span>(mm)</span>
        <input
          ref={hero ? undefined : widthInput}
          type="number"
          inputMode="numeric"
          min="2600"
          max="8000"
          step="100"
          value={width}
          onChange={(e) => setDimension("width", e.target.value)}
          aria-invalid={
            width === "" || widthNumber < 2600 || widthNumber > 8000
          }
          aria-label={
            hero
              ? "Room width in millimetres"
              : "Planner room width in millimetres"
          }
        />
      </label>
      <label>
        Length <span>(mm)</span>
        <input
          type="number"
          inputMode="numeric"
          min="2600"
          max="7000"
          step="100"
          value={depth}
          onChange={(e) => setDimension("depth", e.target.value)}
          aria-invalid={
            depth === "" || depthNumber < 2600 || depthNumber > 7000
          }
          aria-label={
            hero
              ? "Room length in millimetres"
              : "Planner room length in millimetres"
          }
        />
      </label>
    </div>
  );
  return (
    <div
      ref={rootRef}
      onClick={handleAnchor}
      className="mosa-architectural"
      style={
        {
          ...style,
          width: "100%",
          height: "auto",
          color: ink,
          background: paper,
          "--mosa-ink": ink,
          "--mosa-paper": paper,
          "--mosa-clay": accent,
        } as React.CSSProperties
      }
    >
      <style>{CSS}</style>
      <a className="mosa-skip" href="#mosa-planner">
        Skip to the room planner
      </a>
      <section className="mosa-hero" id="mosa-top" aria-labelledby="mosa-title">
        <div className="mosa-hero-scene">
          <img src={heroImage} alt="Illustrative walnut kitchen through a sunlit plaster arch, with a pale stone island and olive wall" fetchPriority="high" width={1783} height={882} />
        </div>
        <header className="mosa-header">
          <a className="mosa-wordmark" href="#mosa-top" aria-label="Mosa Cucina home">Mosa Cucina</a>
          <nav aria-label="Main navigation">
            <a href="#mosa-kitchens">Kitchens</a>
            <a href="#mosa-dressing">Dressing rooms</a>
            <a href="#mosa-furniture">Furniture</a>
            <a href="#mosa-contact">Contact</a>
          </nav>
          <button className="mosa-button primary mosa-header-action" onClick={() => enquire("Discuss a project")}>Start a project</button>
        </header>
        <div className="mosa-hero-copy">
          <h1 id="mosa-title">{title.split("\n").map((line, i) => <React.Fragment key={i}>{i > 0 && <br />}{line}</React.Fragment>)}</h1>
          <div className="mosa-actions">
            <button className="mosa-button primary" onClick={() => enquire("Discuss a project")}>Start a project <Arrow /></button>
            <button className="mosa-button" onClick={startPlan}>2D/3D planner <span className="mosa-diagonal"><Arrow /></span></button>
          </div>
        </div>
      </section>
      <section className="mosa-explore" aria-labelledby="mosa-explore-title">
        <div className="mosa-explore-copy">
          <h2 id="mosa-explore-title">Explore your space</h2>
          <p>Discover kitchens, dressing rooms and furniture, and see how they can work for your home or your projects.</p>
          <div className="mosa-actions">
            <a className="mosa-button light" href="#mosa-home">For home <Arrow /></a>
            <a className="mosa-button inverse" href="#mosa-trade">For trade <Arrow /></a>
          </div>
        </div>
        <div className="mosa-explore-photo">
          <img src={supportingImage} alt="Illustrative dark walnut dressing room, with pale stone and garden daylight" width={1536} height={1024} loading="lazy" />
        </div>
      </section>
      <section className="mosa-section mosa-collections" id="mosa-collections">
        <div className="mosa-section-heading">
          <h2>Start with what you love.</h2>
          <p>
            Bring the room together one choice at a time. Explore the
            essentials, then make every finish your own.
          </p>
        </div>
        <div className="mosa-spaces">
          <article id="mosa-kitchens" className="mosa-space kitchen">
            <div className="mosa-photo">
              <img
                src={heroImage}
                alt="Illustrative kitchen with walnut cabinetry and a limestone island"
                loading="lazy"
              />
            </div>
            <h3>Kitchens</h3>
            <p>
              Cabinets &amp; fronts. Islands &amp; storage. Appliances &amp;
              details. Bring your everyday rituals into one considered space.
            </p>
            <button className="mosa-text-link" onClick={startPlan}>
              Explore your design <Arrow />
            </button>
          </article>
          <article id="mosa-dressing" className="mosa-space dressing">
            <div className="mosa-photo support">
              <img
                src={supportingImage}
                alt="Illustrative walnut dressing room with open shelves and hanging space"
                loading="lazy"
              />
            </div>
            <h3>Dressing rooms</h3>
            <p>
              A place for the things you reach for every day. Start a
              conversation around your room and the way you use it.
            </p>
            <button
              className="mosa-text-link"
              onClick={() => enquire("Dressing room enquiry")}
            >
              Discuss your space <Arrow />
            </button>
          </article>
          <article id="mosa-furniture" className="mosa-space furniture">
            <div className="mosa-photo support">
              <img
                src={furnitureImage}
                alt="Illustrative freestanding walnut sideboard with a pale stone top"
                loading="lazy"
              />
            </div>
            <h3>Furniture</h3>
            <p>
              Pieces that bring a room together. Share what you have in mind and
              explore the details with Mosa.
            </p>
            <button
              className="mosa-text-link"
              onClick={() => enquire("Furniture enquiry")}
            >
              Share your idea <Arrow />
            </button>
          </article>
        </div>
        <p className="mosa-image-note">
          Illustrative design studies, shown as a starting point for your own
          project.
        </p>
      </section>
      <section className="mosa-section mosa-intro" id="mosa-process">
        <div><h2>Picture the possibilities</h2><p className="mosa-intro-line">Big decisions feel lighter when you can see them.</p></div>
        <div className="mosa-intro-right">
          <p>
            Start with your room and the way you use it. Explore the choices,
            see how they work together, and find a direction that feels like
            home.
          </p>
          <ol className="mosa-process">
            <li>
              <strong>Set your space</strong>
              <span>
                Begin with the room dimensions and a layout to explore.
              </span>
            </li>
            <li>
              <strong>Make it yours</strong>
              <span>
                Bring cabinetry, finishes, handles and appliances into view.
              </span>
            </li>
            <li>
              <strong>See the whole picture</strong>
              <span>
                Compare the plan and a live 3D view, then talk through your
                ideas with our team.
              </span>
            </li>
          </ol>
        </div>
      </section>
      <section
        className="mosa-section mosa-planner-section"
        ref={planner}
        id="mosa-planner"
        aria-labelledby="mosa-planner-title"
      >
        <div className="mosa-section-heading">
          <h2 id="mosa-planner-title">Plan your room</h2>
          <p>
            Plan with clarity. Keep the practical plan close while you explore the room in 3D.
            Change the dimensions, layout and details below; both views use the
            same design.
          </p>
        </div>
        <div className="mosa-planner-shell" data-ui="room-planner">
          <div className="mosa-planner-top">
            <div>
              <strong>Your room, in view</strong>
              <span>
                {config.width.toFixed(2)} × {config.depth.toFixed(2)} m <i />{" "}
                {layout}
              </span>
            </div>
            <div className="mosa-segment" aria-label="Planner view">
              <button
                aria-pressed={view === "2D"}
                onClick={() => setView("2D")}
              >
                2D plan
              </button>
              <button
                aria-pressed={view === "3D"}
                onClick={() => setView("3D")}
              >
                3D room
              </button>
            </div>
          </div>
          <div className="mosa-planner-body">
            <aside className="mosa-planner-controls">
              <fieldset>
                <legend>Room dimensions</legend>
                {inputPair()}
                {!dimensionsValid && (
                  <p className="mosa-error" role="status">
                    Use 2,600–8,000 mm width and 2,600–7,000 mm length.
                  </p>
                )}
              </fieldset>
              <fieldset>
                <legend>Layout</legend>
                <div className="mosa-choice-row">
                  {(["Island", "L-shape", "Galley"] as Layout[]).map((l) => (
                    <button
                      key={l}
                      type="button"
                      disabled={l === "Island" && !islandAvailable}
                      aria-pressed={layout === l}
                      onClick={() => setLayout(l)}
                    >
                      {l}
                    </button>
                  ))}
                </div>
                {!islandAvailable && (
                  <p className="mosa-field-note">
                    This example island layout uses at least 3.6 × 3.1 m.
                  </p>
                )}
              </fieldset>
              <fieldset>
                <legend>Cabinet finish</legend>
                <div className="mosa-finish-choices">
                  {FINISHES.map((f) => (
                    <button
                      key={f.name}
                      aria-pressed={finish === f.name}
                      onClick={() => setFinish(f.name)}
                    >
                      <span
                        style={{
                          backgroundColor: f.color,
                          backgroundImage: `url(${MATERIALS})`,
                          backgroundPosition: f.position,
                          backgroundSize: "300% 100%",
                        }}
                      />
                      {f.name}
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend>Handles</legend>
                <div className="mosa-choice-row">
                  <button aria-pressed={brass} onClick={() => setBrass(true)}>
                    Brass
                  </button>
                  <button aria-pressed={!brass} onClick={() => setBrass(false)}>
                    Graphite
                  </button>
                </div>
              </fieldset>
              <fieldset>
                <legend>Appliances &amp; details</legend>
                <label className="mosa-checkbox">
                  <input
                    type="checkbox"
                    checked={sink}
                    onChange={(e) => setSink(e.target.checked)}
                  />{" "}
                  Sink &amp; tap
                </label>
                <label className="mosa-checkbox">
                  <input
                    type="checkbox"
                    checked={hob}
                    onChange={(e) => setHob(e.target.checked)}
                  />{" "}
                  Cooktop
                </label>
              </fieldset>
            </aside>
            <div className="mosa-planner-display">
              {view === "3D" ? (
                <Kitchen3D config={config} />
              ) : (
                <Plan2D config={config} />
              )}
              <div className="mosa-hidden-plan" aria-hidden="true">
                <Plan2D config={config} planRef={planRef} />
              </div>
            </div>
          </div>
          <div className="mosa-planner-bottom">
            <p>
              {finish} · {brass ? "Brass" : "Graphite"} handles ·{" "}
              {(config.width * config.depth).toFixed(1)} m²
            </p>
            <div>
              <button
                className="mosa-text-link"
                disabled={!dimensionsValid}
                onClick={downloadPlan}
              >
                Download 2D plan <Arrow />
              </button>
              <button
                className="mosa-button primary"
                disabled={!dimensionsValid}
                onClick={() => enquire("Discuss my room plan", undefined, true)}
              >
                Talk through this plan <Arrow />
              </button>
            </div>
          </div>
        </div>
        <p className="mosa-model-note">
          A working concept viewer. Confirm measurements, specifications and
          installation details with the Mosa team. The room studies above are
          illustrative, and the planner does not generate a price.
        </p>
        <p className="mosa-status" role="status">
          {downloadStatus}
          {exportHref && (
            <a href={exportHref} download="mosa-room-plan.svg">
              download the SVG file here.
            </a>
          )}
        </p>
      </section>
      <section className="mosa-section mosa-materials">
        <div>
          <h2>Every detail has a place</h2>
          <p>
            Mix materials, compare colors, and find the pieces that make the
            space yours. From the first cabinet to the finishing touch, your
            choices stay in view.
          </p>
        </div>
        <div className="mosa-material-list">
          {FINISHES.map((f, i) => (
            <button
              key={f.name}
              onClick={() => {
                setFinish(f.name);
                startPlan();
              }}
            >
              <span
                className="mosa-material-sample"
                style={{
                  backgroundColor: f.color,
                  backgroundImage: `url(${MATERIALS})`,
                  backgroundPosition: f.position,
                  backgroundSize: "300% 100%",
                }}
              />
              <span>
                <strong>{f.name}</strong>
                <small>
                  {
                    [
                      "Warm timber character",
                      "Quiet, light cabinetry",
                      "A pale mineral tone",
                    ][i]
                  }
                </small>
              </span>
              <Arrow />
            </button>
          ))}
        </div>
      </section>
      <section className="mosa-section mosa-audiences">
        <h2>For your project</h2>
        <div className="mosa-audience-row">
          <article id="mosa-home">
            <h3>For your home</h3>
            <p>
              A kitchen should feel like home. Start with the way you use your
              space, shape a layout and choose the details that feel right for
              you.
            </p>
            <button
              className="mosa-text-link"
              onClick={() => enquire("Request a consultation", "For my home")}
            >
              Talk about your home <Arrow />
            </button>
          </article>
          <article id="mosa-trade">
            <h3>For the trade</h3>
            <p>
              Bring the plans, references and questions behind your project.
              Discuss the kitchens, dressing rooms or furniture you have in mind
              with Mosa.
            </p>
            <button
              className="mosa-text-link"
              onClick={() =>
                enquire("Trade project enquiry", "For a trade project")
              }
            >
              Discuss a trade project <Arrow />
            </button>
          </article>
        </div>
      </section>
      <section
        className="mosa-section mosa-contact"
        ref={contact}
        id="mosa-contact"
        aria-labelledby="mosa-contact-title"
      >
        <div className="mosa-contact-copy">
          <h2 id="mosa-contact-title">
            Let’s make room
          </h2>
          <p>
            Your ideas are a good place to start. Tell us about your project and
            the direction you want to explore. Let’s make room for something good.
          </p>
          <div className="mosa-contact-actions">
            <button className="mosa-text-link" onClick={() => enquire("Request a consultation")}>Request a consultation <Arrow /></button>
            <button className="mosa-text-link" onClick={() => enquire("Request a quote")}>Request a quote <Arrow /></button>
          </div>
          <a className="mosa-email" href={`mailto:${contactEmail}`}>
            {contactEmail}
          </a>
          <p className="mosa-small">
            A kitchen, dressing room or furniture project.
            <br />
            For your home, or for the trade.
          </p>
        </div>
        <form
          ref={formRef}
          onSubmit={prepareMessage}
          onChange={(event) => {
            if (draft) setDraft("");
            const field = (event.target as HTMLElement).getAttribute("name") || "";
            if (field && errors[field]) {
              setErrors(previous => {
                const next = { ...previous };
                delete next[field];
                return next;
              });
            }
          }}
          noValidate
        >
          <div className="mosa-form-row">
            <label>
              Your name
              <input
                name="name"
                aria-label="Your name"
                autoComplete="name"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "mosa-name-error" : undefined}
              />
              {errors.name && (
                <span id="mosa-name-error" className="mosa-error">
                  {errors.name}
                </span>
              )}
            </label>
            <label>
              Email address
              <input
                name="email"
                aria-label="Email address"
                type="email"
                autoComplete="email"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "mosa-email-error" : undefined}
              />
              {errors.email && (
                <span id="mosa-email-error" className="mosa-error">
                  {errors.email}
                </span>
              )}
            </label>
          </div>
          <div className="mosa-form-row">
            <label>
              I’d like to
              <select
                value={intent}
                onChange={(e) => {
                  setIntent(e.target.value);
                  setDraft("");
                }}
              >
                {[
                  "Discuss a project",
                  "Request a consultation",
                  "Request a quote",
                  "Discuss my room plan",
                  "Dressing room enquiry",
                  "Furniture enquiry",
                  "Trade project enquiry",
                ].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label>
              This project is
              <select
                value={audience}
                onChange={(e) => {
                  setAudience(e.target.value);
                  setDraft("");
                }}
              >
                <option>For my home</option>
                <option>For a trade project</option>
              </select>
            </label>
          </div>
          <label>
            Tell us about your project
            <textarea
              name="message"
              aria-label="Tell us about your project"
              rows={4}
              placeholder="Your space, ideas, location and what you’d like to discuss…"
              aria-invalid={!!errors.message}
              aria-describedby={
                errors.message ? "mosa-message-error" : undefined
              }
            />
            {errors.message && (
              <span id="mosa-message-error" className="mosa-error">
                {errors.message}
              </span>
            )}
          </label>
          <label className="mosa-checkbox">
            <input
              type="checkbox"
              name="plan"
              checked={includePlan}
              aria-invalid={includePlan && !dimensionsValid}
              aria-describedby={includePlan && !dimensionsValid ? "mosa-plan-error" : undefined}
              onChange={(e) => {
                setIncludePlan(e.target.checked);
                setDraft("");
              }}
            />{" "}
            Include my current concept-plan summary
          </label>
          {includePlan && !dimensionsValid && (
            <p id="mosa-plan-error" className="mosa-error">
              Enter valid room dimensions in the planner, or clear the plan-summary checkbox.
            </p>
          )}
          {includePlan && dimensionsValid && <p className="mosa-field-note">{summary}</p>}
          <button className="mosa-button primary" type="submit">
            Prepare your message <Arrow />
          </button>
          <p className="mosa-small">
            This prepares an email draft. Your message is sent only when you
            press Send in your email app.
          </p>
          {draft && (
            <div className="mosa-draft" role="status">
              <p>Your message is ready.</p>
              <a className="mosa-text-link" href={draft}>
                Open your email draft <Arrow />
              </a>
              <p className="mosa-small">
                If your browser doesn’t open an email app, write to{" "}
                <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
              </p>
            </div>
          )}
        </form>
      </section>
      <footer className="mosa-footer">
        <a className="mosa-wordmark" href="#mosa-top">
          Mosa Cucina
        </a>
        <p>Thoughtfully planned. Made for living.</p>
        <a className="mosa-text-link" href="#mosa-top">
          Back to top <Arrow />
        </a>
        <span>© 2026 Mosa Cucina <span>Interior imagery shows illustrative design studies.</span></span>
      </footer>
    </div>
  );
}
addPropertyControls(MosaArchitecturalSite, {
  title: {
    type: ControlType.String,
    title: "Headline",
    defaultValue: "Kitchens, dressing\nrooms and furniture\nfor your space.",
    displayTextArea: true,
  },
  heroImage: { type: ControlType.Image, title: "Room image" },
  supportingImage: { type: ControlType.Image, title: "Dressing image" },
  furnitureImage: { type: ControlType.Image, title: "Furniture image" },
  contactEmail: {
    type: ControlType.String,
    title: "Contact email",
    defaultValue: "hello@mosacusina.com",
  },
  ink: { type: ControlType.Color, title: "Ink", defaultValue: "#1c2417" },
  paper: { type: ControlType.Color, title: "Paper", defaultValue: "#efede6" },
  accent: { type: ControlType.Color, title: "Focus", defaultValue: "#4b5b30" },
});

const CSS = `
@font-face{font-family:MosaSans;src:url('https://framerusercontent.com/assets/QxZJGReFWClL9XN5Z9ELmog7M20.woff2') format('woff2');font-style:normal;font-weight:100 900;font-display:swap}
@font-face{font-family:MosaDisplay;src:url('https://framerusercontent.com/assets/9KwIcPk5ILwN9aQrd5b7llrS3Q.woff2') format('woff2');font-style:normal;font-weight:400;font-display:swap}
.mosa-architectural{--mosa-ink:#1c2417;--mosa-paper:#efede6;--mosa-clay:#4b5b30;--mosa-olive:#55583b;--mosa-light:#f3eee4;--mosa-body:#474b3e;--mosa-line:#a8ad99;--mosa-panel:#faf9f4;--mosa-ease:cubic-bezier(.16,1,.3,1);position:relative;isolation:isolate;overflow:clip;color-scheme:light;caret-color:var(--mosa-clay);font-family:MosaSans,Onest,sans-serif;font-size:16px;line-height:1.65;font-weight:400;scrollbar-color:#7c8467 #e4e5d9}
.mosa-architectural *{box-sizing:border-box}.mosa-architectural ::selection{background:#d5dfc0;color:#1c2417}.mosa-architectural h1,.mosa-architectural h2,.mosa-architectural h3,.mosa-architectural p{margin:0}.mosa-architectural h1,.mosa-architectural h2{font-family:MosaDisplay,MosaSans,sans-serif;font-weight:400;letter-spacing:-.035em;line-height:1.05}.mosa-architectural h2{font-size:clamp(35px,3.55vw,58px);text-wrap:balance}.mosa-architectural h3{font-size:clamp(26px,2.3vw,36px);letter-spacing:-.035em;line-height:1.15;font-weight:500}.mosa-architectural p{max-width:65ch;text-wrap:pretty}.mosa-architectural em{font-style:normal}.mosa-architectural button,.mosa-architectural input,.mosa-architectural select,.mosa-architectural textarea{font:inherit;color:inherit}.mosa-architectural button{cursor:pointer;background:none;border:0}.mosa-architectural button:disabled{opacity:.42;cursor:not-allowed}.mosa-architectural a{color:inherit;text-underline-offset:6px}.mosa-architectural :focus-visible{outline:3px solid var(--mosa-clay);outline-offset:5px}.mosa-architectural img{display:block;width:100%;max-width:100%}.mosa-architectural section[id],.mosa-architectural article[id]{scroll-margin-top:28px}.mosa-skip{position:absolute;z-index:20;left:20px;top:-100px;background:var(--mosa-light);padding:12px 18px}.mosa-skip:focus{top:12px}
.mosa-hero{position:relative;aspect-ratio:1487/734;width:100%;background:#ddd3c2;container-type:inline-size}.mosa-hero-scene{position:absolute;inset:0;overflow:hidden}.mosa-hero-scene>img{width:100%;height:100%;object-fit:cover;animation:mosa-room-settle 950ms var(--mosa-ease) both}.mosa-header{position:absolute;left:5.38%;right:3.23%;top:1.06cqw;display:flex;align-items:center;gap:2.5cqw;z-index:2}.mosa-wordmark{font-family:MosaSans,Onest,sans-serif;font-size:clamp(28px,2.8cqw,49px);font-weight:650;letter-spacing:-.04em;line-height:1.12;text-decoration:none;white-space:nowrap}.mosa-header nav{display:flex;align-items:center;gap:2.1cqw;margin-left:auto;font-size:clamp(13px,1.21cqw,21px);font-weight:500;line-height:1.2}.mosa-header nav a{display:inline-flex;align-items:center;min-height:44px;text-decoration:none;white-space:nowrap;transition:opacity 180ms ease}.mosa-header nav a:hover{opacity:.62}.mosa-header-action{font-size:clamp(13px,1.18cqw,19px)!important;min-height:44px!important;padding:.62cqw 1.55cqw!important;white-space:nowrap}.mosa-hero-copy{position:absolute;top:39.3%;left:5.45%;width:29%;z-index:1}.mosa-hero-copy h1{font-size:clamp(36px,3.36cqw,65px);line-height:1.01;letter-spacing:-.04em;white-space:nowrap}.mosa-actions{display:flex;align-items:center;gap:22px;flex-wrap:wrap}.mosa-hero-copy .mosa-actions{margin-top:2.8cqw;gap:1.45cqw;flex-wrap:nowrap}.mosa-button{display:inline-flex;align-items:center;justify-content:center;gap:20px;min-height:50px;padding:12px 24px;border:1px solid currentColor!important;border-radius:1px;background:transparent!important;text-decoration:none;font-size:16px;line-height:1.25;font-weight:500;transition:background-color 180ms ease,color 180ms ease,transform 180ms var(--mosa-ease)}.mosa-button.primary{background:#3d462d!important;color:var(--mosa-light);border-color:#3d462d!important}.mosa-button.light{background:var(--mosa-light)!important;color:var(--mosa-ink);border-color:var(--mosa-light)!important}.mosa-button.inverse{color:var(--mosa-light);border-color:var(--mosa-light)!important}.mosa-button:hover:not(:disabled){background:#d8ddcc!important}.mosa-button.primary:hover:not(:disabled){background:#29321e!important}.mosa-button.inverse:hover{background:#f3eee4!important;color:#343e27}.mosa-button.light:hover{background:#e1e5d5!important}.mosa-button:active:not(:disabled){transform:translateY(1px)}.mosa-button svg{flex-shrink:0;transition:transform 180ms var(--mosa-ease)}.mosa-button:hover:not(:disabled)>svg{transform:translateX(3px)}.mosa-diagonal{display:inline-flex;transform:rotate(-45deg)}.mosa-diagonal svg{width:19px}.mosa-hero-copy .mosa-button{font-size:clamp(14px,1.25cqw,22px);padding:.85cqw 1.15cqw;min-height:44px;white-space:nowrap;gap:.75cqw}.mosa-hero-copy .mosa-button:first-child{min-width:13.8cqw}.mosa-hero-copy .mosa-button:last-child{min-width:12.6cqw;background:rgba(239,235,224,.55)!important}.mosa-hero-copy .mosa-button:last-child:hover{background:#ecebde!important}
.mosa-explore{display:grid;grid-template-columns:43.75% 56.25%;background:var(--mosa-olive);color:var(--mosa-light);container-type:inline-size}.mosa-explore-copy{padding:4.35cqw 6% 4.5cqw 10.8%;align-self:start}.mosa-explore h2{font-family:MosaSans,Onest,sans-serif;font-size:clamp(35px,3.42cqw,58px);font-weight:400;line-height:1.12;letter-spacing:-.04em;white-space:nowrap}.mosa-explore p{font-size:clamp(16px,1.21cqw,21px);line-height:1.4;margin-top:18px;max-width:44ch;color:var(--mosa-light)}.mosa-explore .mosa-actions{margin-top:30px;gap:2.35cqw;flex-wrap:nowrap}.mosa-explore .mosa-button{min-width:13.2cqw;font-size:clamp(15px,1.2cqw,21px);min-height:56px;justify-content:space-between;padding:12px 22px;gap:28px}.mosa-explore-photo{padding-top:2.42cqw;padding-bottom:2.42cqw;overflow:hidden}.mosa-explore-photo img{height:100%;max-height:560px;min-height:380px;aspect-ratio:1.74;object-fit:cover;object-position:center top}.mosa-explore :focus-visible{outline-color:#f2e2b4}
.mosa-section{padding:110px 5.4%;max-width:1720px;margin-inline:auto;width:100%}.mosa-section-heading{display:flex;align-items:flex-end;justify-content:space-between;gap:65px;margin-bottom:50px}.mosa-section-heading h2{max-width:15ch}.mosa-section-heading>p{font-size:17px;line-height:1.65;max-width:45ch;color:var(--mosa-body)}.mosa-spaces{display:grid;grid-template-columns:1.55fr 1fr;column-gap:5%;row-gap:60px}.mosa-space{min-width:0}.mosa-space.kitchen{grid-row:span 2}.mosa-space .mosa-photo{aspect-ratio:1.43;overflow:hidden;margin-bottom:25px;background:#d7d4c8}.mosa-space.kitchen .mosa-photo{aspect-ratio:.87}.mosa-space.furniture .mosa-photo{aspect-ratio:1.8}.mosa-photo>img{width:100%;height:100%;object-fit:cover;transition:transform 650ms var(--mosa-ease)}.mosa-space.kitchen img{object-position:72% center}.mosa-space h3{margin-bottom:13px}.mosa-space p{color:var(--mosa-body);font-size:16px;line-height:1.65;max-width:47ch;margin-bottom:16px}.mosa-text-link{display:inline-flex;align-items:center;justify-content:flex-start;gap:18px;padding:9px 0;min-height:44px;line-height:1.35;text-decoration:none;font-size:15px;font-weight:500;transition:opacity 180ms ease}.mosa-text-link>svg{flex-shrink:0;transition:transform 180ms var(--mosa-ease)}.mosa-text-link:hover>svg{transform:translateX(4px)}.mosa-text-link:hover{opacity:.7}.mosa-image-note{font-size:13px!important;line-height:1.5;color:#545948;margin-top:35px!important}.mosa-intro{display:grid;grid-template-columns:1fr 1.2fr;gap:10%;padding-top:15px;padding-bottom:105px}.mosa-intro h2{max-width:14ch}.mosa-intro-line{margin-top:25px!important;font-size:18px;color:var(--mosa-body);max-width:30ch!important}.mosa-intro-right>p{font-size:17px;color:var(--mosa-body);margin-bottom:34px}.mosa-process{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:26px}.mosa-process li{display:grid;grid-template-columns:170px 1fr;gap:24px}.mosa-process strong{font-weight:500;line-height:1.45}.mosa-process span{font-size:15px;line-height:1.6;color:var(--mosa-body)}
.mosa-planner-section{background:#e1e4d8;max-width:none;padding-top:90px;padding-bottom:70px}.mosa-planner-section>.mosa-section-heading,.mosa-planner-shell,.mosa-model-note,.mosa-status{max-width:1500px;margin-inline:auto!important}.mosa-planner-shell{background:var(--mosa-panel)}.mosa-planner-top{display:flex;align-items:center;justify-content:space-between;gap:24px;padding:23px 28px;background:#f1f2e9}.mosa-planner-top>div:first-child{display:flex;flex-direction:column;gap:5px}.mosa-planner-top strong{font-size:18px;font-weight:500}.mosa-planner-top span{font-size:14px;color:#515944;font-variant-numeric:tabular-nums}.mosa-planner-top i{display:inline-block;width:3px;height:3px;background:#637153;border-radius:50%;margin:0 10px;vertical-align:middle}.mosa-segment{display:flex;gap:3px;padding:4px;background:#e0e5d6;border-radius:4px}.mosa-segment button{min-height:42px;padding:9px 20px;font-size:14px;border-radius:2px;transition:background-color 180ms ease,color 180ms ease}.mosa-segment button[aria-pressed=true]{background:#3d462d;color:var(--mosa-light)}.mosa-segment button:hover:not([aria-pressed=true]){background:#cfd7c1}.mosa-planner-body{display:grid;grid-template-columns:285px minmax(0,1fr);min-height:620px}.mosa-planner-controls{padding:27px 24px;background:#f0f1e8}.mosa-planner-controls fieldset{border:0;margin:0 0 29px;padding:0;min-width:0}.mosa-planner-controls fieldset:last-child{margin-bottom:0}.mosa-planner-controls legend{font-size:14px;font-weight:600;margin-bottom:12px;padding:0}.mosa-dimension-pair{display:flex;gap:12px}.mosa-dimension-pair label{min-width:0;flex:1;font-size:14px;line-height:1.5}.mosa-dimension-pair label>span{font-size:13px}.mosa-dimension-pair input{display:block;width:100%;min-width:0;margin-top:5px;min-height:44px;padding:9px;border:1px solid #929b83;background:#fcfcf7;border-radius:2px;font-size:16px;line-height:1.4;font-variant-numeric:tabular-nums}.mosa-choice-row{display:flex;gap:6px;flex-wrap:wrap}.mosa-choice-row button{min-height:42px;padding:9px 11px;border:1px solid #a5af96;border-radius:2px;font-size:13px;line-height:1.3;transition:background-color 180ms ease,border-color 180ms ease}.mosa-choice-row button[aria-pressed=true]{background:#d9e1cb;border-color:#4b5b30}.mosa-choice-row button:hover:not(:disabled){background:#e1e6d7}.mosa-finish-choices{display:flex;gap:17px}.mosa-finish-choices button{font-size:13px;line-height:1.4;display:flex;flex-direction:column;align-items:center;gap:9px;min-height:70px;padding:3px 0}.mosa-finish-choices button>span{display:block;width:42px;height:42px;border-radius:2px;outline:1px solid #8e9780;transition:transform 180ms var(--mosa-ease)}.mosa-finish-choices button[aria-pressed=true]>span{outline:2px solid #3d462d;outline-offset:3px}.mosa-finish-choices button:hover>span{transform:translateY(-2px)}.mosa-checkbox{display:flex!important;align-items:center;gap:10px;font-size:14px!important;line-height:1.5!important;min-height:35px;margin:0 0 5px!important}.mosa-checkbox input{width:18px!important;height:18px!important;min-height:0!important;accent-color:#3d462d;flex-shrink:0;margin:0!important;padding:0!important}.mosa-planner-display{position:relative;min-width:0;min-height:620px;background:#f6f2e9;overflow:hidden}.mosa-plan-svg{display:block;width:100%;height:100%;max-height:700px}.mosa-three{position:relative;width:100%;height:100%;min-height:620px}.mosa-three>canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab;transition:opacity 180ms}.mosa-three>canvas:active{cursor:grabbing}.mosa-camera-tools{position:absolute;left:50%;bottom:55px;transform:translateX(-50%);display:flex;background:#faf9f2;border:1px solid #9aa48c;border-radius:3px;z-index:2;white-space:nowrap}.mosa-camera-tools button{display:flex;align-items:center;justify-content:center;min-width:42px;height:42px;padding:8px 12px;font-size:13px;transition:background-color 180ms}.mosa-camera-tools button+button{border-left:1px solid #bbc3af}.mosa-camera-tools button:hover{background:#e1e7d5}.mosa-view-help{position:absolute;left:14px;right:14px;bottom:15px;max-width:none!important;margin:0!important;font-size:13px!important;line-height:1.4;text-align:center;color:#515944;pointer-events:none}.mosa-scene-fallback{position:absolute;inset:0}.mosa-scene-fallback>p{position:absolute;bottom:115px;left:20px;right:20px;text-align:center;font-size:14px;background:#f4f1e8;padding:10px}.mosa-hidden-plan{position:absolute;width:800px;height:560px;left:-9999px;pointer-events:none}.mosa-planner-bottom{display:flex;align-items:center;justify-content:space-between;gap:24px;padding:23px 28px;background:#f1f2e9}.mosa-planner-bottom>p{font-size:14px;color:#515944}.mosa-planner-bottom>div{display:flex;align-items:center;gap:26px}.mosa-planner-bottom .mosa-button{font-size:14px}.mosa-planner-bottom .mosa-text-link{font-size:14px}.mosa-model-note{font-size:13px;line-height:1.6;color:#4b5540;margin-top:20px!important}.mosa-status{font-size:14px;line-height:1.5;min-height:22px;margin-top:8px!important}.mosa-error{display:block;color:#853b2e!important;font-size:13px!important;line-height:1.5!important;margin-top:8px!important}.mosa-field-note{font-size:13px!important;line-height:1.5!important;color:#515944!important;margin-top:10px!important}.mosa-architectural input[aria-invalid=true],.mosa-architectural textarea[aria-invalid=true]{border-color:#a04e3b}
.mosa-materials{display:grid;grid-template-columns:1fr 1fr;gap:12%;padding-top:115px;padding-bottom:110px}.mosa-materials h2{max-width:14ch}.mosa-materials>div:first-child>p{font-size:17px;color:var(--mosa-body);margin-top:28px;max-width:45ch}.mosa-material-list{display:flex;flex-direction:column;gap:18px}.mosa-material-list>button{display:flex;align-items:center;text-align:left;gap:24px;background:#e5e7dc;padding:20px;width:100%;border-radius:2px;transition:background-color 180ms ease}.mosa-material-list>button:hover{background:#dce3d0}.mosa-material-sample{display:block;width:80px;height:80px;flex-shrink:0;border-radius:1px}.mosa-material-list strong,.mosa-material-list small{display:block}.mosa-material-list strong{font-size:21px;line-height:1.35;font-weight:500;letter-spacing:-.02em}.mosa-material-list small{font-size:14px;color:#4b5540;margin-top:6px;line-height:1.5}.mosa-material-list svg{margin-left:auto;flex-shrink:0}.mosa-audiences{padding-top:0;padding-bottom:110px}.mosa-audience-row{display:grid;grid-template-columns:1fr 1fr;gap:8%;margin-top:45px}.mosa-audience-row article{padding:30px 0 0}.mosa-audience-row p{font-size:17px;color:var(--mosa-body);margin-top:20px;margin-bottom:17px;max-width:45ch}.mosa-contact{display:grid;grid-template-columns:1fr 1.15fr;gap:9%;max-width:none;background:#dce1d2;padding-top:100px;padding-bottom:90px}.mosa-contact-copy h2{max-width:12ch}.mosa-contact-copy>p{font-size:17px;color:var(--mosa-body);margin-top:28px;max-width:38ch}.mosa-contact-actions{display:flex;flex-direction:column;align-items:flex-start;gap:4px;margin:22px 0 18px}.mosa-email{display:inline-block;font-size:clamp(18px,1.9vw,27px);letter-spacing:-.025em;margin:15px 0;overflow-wrap:anywhere}.mosa-contact .mosa-small{font-size:13px;line-height:1.65;color:#4b5540;margin-top:17px}.mosa-contact form{max-width:760px;min-width:0}.mosa-contact form>label,.mosa-form-row>label{display:flex;flex-direction:column;gap:9px;margin-bottom:22px;font-size:14px;font-weight:500;line-height:1.5;min-width:0}.mosa-form-row{display:grid;grid-template-columns:1fr 1fr;gap:20px}.mosa-contact input,.mosa-contact textarea,.mosa-contact select{width:100%;min-height:48px;border:1px solid #8b977d;border-radius:2px;padding:12px;background:#f7f8f0;font-size:16px;line-height:1.5}.mosa-contact textarea{resize:vertical;min-height:135px}.mosa-contact textarea::placeholder{color:#58624c;opacity:1}.mosa-contact form>.mosa-button{margin-top:15px;font-size:15px;min-height:50px}.mosa-contact .mosa-checkbox{flex-direction:row;align-items:center;margin-top:5px!important;font-weight:400}.mosa-draft{background:#eef2e5;padding:22px;margin-top:25px}.mosa-draft>p:first-child{font-size:18px;font-weight:500;margin-bottom:8px}.mosa-footer{background:#29321f;color:var(--mosa-light);padding:55px 5.4% 27px;display:grid;grid-template-columns:1fr 1fr auto;align-items:center;gap:32px}.mosa-footer .mosa-wordmark{font-size:36px}.mosa-footer>p{font-size:15px;color:#e1e5d7}.mosa-footer>span{grid-column:1/-1;display:flex;justify-content:space-between;gap:25px;font-size:13px;color:#cbd2bd;padding-top:22px}.mosa-footer .mosa-text-link{font-size:14px}.mosa-footer :focus-visible{outline-color:#f2e2b4}
@keyframes mosa-room-settle{from{transform:scale(1.025)}to{transform:scale(1)}}
@media(hover:hover) and (prefers-reduced-motion:no-preference){.mosa-photo:hover>img{transform:scale(1.025)}}
@media(min-width:1720px){.mosa-section{padding-inline:92px}.mosa-contact,.mosa-planner-section{padding-inline:max(92px,calc((100% - 1536px)/2))}}
@media(min-width:810px) and (max-width:1199px){.mosa-header{gap:2cqw;left:4.5%;right:3%}.mosa-wordmark{font-size:2.8cqw}.mosa-header nav{gap:1.7cqw;font-size:13px}.mosa-header-action{font-size:13px!important;min-height:44px!important}.mosa-hero-copy{left:5%;width:31%}.mosa-hero-copy h1{font-size:3.45cqw}.mosa-hero-copy .mosa-button{font-size:13px;padding:.7cqw 1cqw;min-height:44px}.mosa-hero-copy .mosa-button svg{width:18px}.mosa-hero-copy .mosa-actions{gap:1cqw}.mosa-explore h2{font-size:3.35cqw}.mosa-explore p{font-size:16px}.mosa-explore .mosa-actions{gap:1.3cqw;margin-top:23px}.mosa-explore .mosa-button{padding:10px 14px;min-height:46px;font-size:13px;min-width:13.2cqw;gap:15px}.mosa-explore .mosa-button svg{width:19px}.mosa-explore-photo img{min-height:330px}.mosa-section{padding:80px 5%}.mosa-section-heading{gap:40px}.mosa-section-heading>p{font-size:16px;max-width:38ch}.mosa-spaces{gap:40px 5%}.mosa-space.kitchen .mosa-photo{aspect-ratio:.78}.mosa-space p{font-size:15px}.mosa-intro{gap:7%;padding-top:15px}.mosa-process li{display:block}.mosa-process strong{display:block;margin-bottom:6px}.mosa-planner-body{grid-template-columns:250px minmax(0,1fr)}.mosa-planner-controls{padding:24px 18px}.mosa-planner-bottom{align-items:flex-start;gap:18px;padding:23px}.mosa-planner-bottom>div{flex-direction:column;align-items:flex-end;gap:8px}.mosa-planner-bottom>p{max-width:20ch}.mosa-materials{gap:7%}.mosa-material-list>button{padding:17px;gap:17px}.mosa-material-sample{width:66px;height:66px}.mosa-material-list strong{font-size:19px}.mosa-material-list small{font-size:13px}.mosa-contact{gap:7%}.mosa-contact-copy>p{font-size:16px}}
@media(min-width:810px) and (max-width:1000px){.mosa-hero-copy .mosa-actions{flex-direction:column;align-items:stretch;max-width:220px;gap:8px;margin-top:20px}.mosa-hero-copy .mosa-button{justify-content:space-between;min-height:40px}.mosa-explore .mosa-actions{gap:12px}.mosa-explore .mosa-button{padding:10px 12px;gap:12px}}
@media(max-width:809px){.mosa-hero{aspect-ratio:auto;display:flex;flex-direction:column;background:#eee8dc}.mosa-header{position:relative;inset:auto;display:grid;grid-template-columns:1fr auto;gap:16px 12px;padding:20px 24px 0}.mosa-wordmark{font-size:27px;letter-spacing:-.04em}.mosa-header nav{grid-row:2;grid-column:1/-1;margin:0;width:100%;display:grid;grid-template-columns:repeat(4,max-content);justify-content:space-between;gap:5px;font-size:13px}.mosa-header nav a{min-height:40px}.mosa-header-action{grid-column:2;grid-row:1;font-size:13px!important;min-height:42px!important;padding:10px 13px!important}.mosa-hero-copy{position:relative;inset:auto;width:100%;padding:36px 24px 30px}.mosa-hero-copy h1{font-size:clamp(33px,8.5vw,52px);line-height:1.02;letter-spacing:-.04em;white-space:normal}.mosa-hero-copy .mosa-actions{margin-top:28px;gap:10px;width:100%;flex-wrap:nowrap;max-width:480px}.mosa-hero-copy .mosa-button{flex:1;min-width:0!important;min-height:48px;padding:12px 11px;font-size:14px;gap:12px;justify-content:space-between}.mosa-hero-copy .mosa-button svg{width:21px}.mosa-hero-scene{position:relative;order:3;inset:auto;width:100%;aspect-ratio:1.15;min-height:0}.mosa-hero-scene>img{width:100%;height:100%;object-fit:cover;object-position:74% center;animation:none}.mosa-explore{display:flex;flex-direction:column}.mosa-explore-copy{padding:45px 24px 36px}.mosa-explore h2{font-size:clamp(32px,7.5vw,47px);white-space:normal;letter-spacing:-.035em}.mosa-explore p{font-size:16px;line-height:1.55;max-width:42ch;margin-top:18px}.mosa-explore .mosa-actions{margin-top:25px;gap:16px;flex-wrap:nowrap}.mosa-explore .mosa-button{min-width:0;flex:1;font-size:15px;min-height:51px;padding:12px 17px;gap:18px}.mosa-explore-photo{padding:0 0 24px 24px}.mosa-explore-photo img{min-height:0;max-height:500px;aspect-ratio:1.2;object-position:center top}.mosa-section{padding:64px 24px}.mosa-architectural h2{font-size:clamp(34px,7.8vw,49px);max-width:17ch}.mosa-architectural h3{font-size:29px}.mosa-section-heading{display:block;margin-bottom:35px}.mosa-section-heading>p{font-size:16px;margin-top:23px;max-width:45ch}.mosa-spaces{display:flex;flex-direction:column;gap:42px}.mosa-space .mosa-photo,.mosa-space.kitchen .mosa-photo{aspect-ratio:1.08;margin-bottom:22px}.mosa-space.furniture .mosa-photo{aspect-ratio:1.3}.mosa-space p{font-size:16px;margin-top:0;margin-bottom:12px}.mosa-text-link{font-size:15px}.mosa-image-note{font-size:13px;margin-top:26px!important}.mosa-intro{display:flex;flex-direction:column;gap:27px;padding-top:5px;padding-bottom:65px}.mosa-intro h2{max-width:13ch}.mosa-intro-line{font-size:17px;margin-top:23px!important;max-width:35ch!important}.mosa-intro-right>p{font-size:16px;margin-bottom:30px}.mosa-process{gap:25px}.mosa-process li{display:block}.mosa-process strong{display:block;margin-bottom:7px;font-size:16px}.mosa-process span{font-size:15px}.mosa-planner-section{padding:60px 18px 40px}.mosa-planner-section>.mosa-section-heading{padding-inline:6px}.mosa-planner-top{padding:18px 16px;gap:12px}.mosa-planner-top strong{font-size:15px}.mosa-planner-top span{font-size:13px}.mosa-segment{padding:3px;gap:1px}.mosa-segment button{min-height:42px;padding:8px 11px;font-size:13px;white-space:nowrap}.mosa-planner-body{display:flex;flex-direction:column}.mosa-planner-controls{order:2;display:grid;grid-template-columns:1fr 1fr;gap:24px 18px;padding:25px 18px}.mosa-planner-controls fieldset{margin:0}.mosa-planner-controls fieldset:first-child{grid-column:1/-1}.mosa-planner-controls fieldset:last-child{grid-column:1/-1}.mosa-planner-controls legend{font-size:14px}.mosa-planner-display{order:1;min-height:425px}.mosa-three{height:425px;min-height:425px}.mosa-plan-svg{min-height:380px}.mosa-finish-choices{gap:13px}.mosa-finish-choices button{font-size:12px}.mosa-finish-choices button>span{width:34px;height:34px}.mosa-choice-row{gap:6px}.mosa-choice-row button{font-size:12px;min-height:42px;padding:8px 10px}.mosa-checkbox{font-size:14px!important;min-height:42px}.mosa-camera-tools{bottom:65px}.mosa-camera-tools button{min-width:38px;padding:8px 9px}.mosa-view-help{font-size:12px!important;bottom:18px;line-height:1.5}.mosa-planner-bottom{display:flex;flex-direction:column;align-items:flex-start;padding:22px 18px;gap:17px}.mosa-planner-bottom>div{width:100%;display:flex;flex-direction:column;align-items:flex-start;gap:12px}.mosa-planner-bottom .mosa-button{width:100%;min-height:48px}.mosa-model-note{font-size:13px}.mosa-status{font-size:13px}.mosa-materials{display:flex;flex-direction:column;gap:30px;padding-top:65px;padding-bottom:55px}.mosa-materials h2{max-width:14ch}.mosa-materials>div:first-child>p{font-size:16px;margin-top:23px}.mosa-material-list{gap:13px}.mosa-material-list>button{padding:17px;gap:17px}.mosa-material-sample{width:64px;height:64px}.mosa-material-list strong{font-size:20px}.mosa-material-list small{font-size:13px}.mosa-audiences{padding-top:10px;padding-bottom:65px}.mosa-audience-row{display:flex;flex-direction:column;gap:30px;margin-top:12px}.mosa-audience-row article{padding-top:24px}.mosa-audience-row p{font-size:16px;margin-top:16px}.mosa-contact{display:flex;flex-direction:column;gap:40px;padding-top:64px;padding-bottom:60px}.mosa-contact-copy h2{max-width:13ch}.mosa-contact-copy>p{font-size:16px;margin-top:23px}.mosa-contact-actions{margin-top:17px;margin-bottom:10px}.mosa-email{font-size:20px}.mosa-form-row{grid-template-columns:1fr;gap:0}.mosa-contact input,.mosa-contact select,.mosa-contact textarea{font-size:16px}.mosa-contact form>.mosa-button{width:100%;min-height:50px}.mosa-contact .mosa-small{font-size:13px}.mosa-footer{display:flex;flex-direction:column;align-items:flex-start;padding:40px 24px 25px;gap:22px}.mosa-footer .mosa-wordmark{font-size:32px}.mosa-footer>p{font-size:14px}.mosa-footer>span{display:flex;flex-direction:column;gap:10px;font-size:12px;padding-top:8px}}
@media(max-width:359px){.mosa-header{padding-inline:18px;gap:12px 8px}.mosa-wordmark{font-size:24px}.mosa-header-action{font-size:11px!important;padding:9px 10px!important}.mosa-header nav{font-size:12px}.mosa-hero-copy{padding-inline:18px}.mosa-hero-copy h1{font-size:30px}.mosa-hero-copy .mosa-button{font-size:12px;padding:11px 9px;gap:6px}.mosa-explore-copy,.mosa-section{padding-inline:20px}.mosa-planner-section{padding-inline:14px}.mosa-finish-choices{gap:9px}.mosa-choice-row button{font-size:11px;padding:7px 8px}}
@media(prefers-reduced-motion:reduce){.mosa-architectural *{animation:none!important;transition:none!important;scroll-behavior:auto!important}.mosa-hero-scene>img{transform:none!important}}

`;
