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
  collectionImage?: string;
  supportingImage?: string;
  furnitureImage?: string;
  contactEmail?: string;
  whatsappPhone?: string;
  title?: string;
  ink?: string;
  paper?: string;
  accent?: string;
}
const HERO =
  "https://framerusercontent.com/images/BU14NxPsmgfdzV7Lwlpu0aOajY.png";
const SPACES =
  "https://framerusercontent.com/images/7RM47S19GyMR2QhfB8bVkROoMt0.png";
const COLLECTION = "https://framerusercontent.com/images/yRWvpsLRxoDVwlNSnBFppFSWyPo.png";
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
            stroke="#3b332d"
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
          <path d="M8 0 0 4l8 4" fill="none" stroke="#8d7a66" strokeWidth="1" />
        </marker>
      </defs>
      <rect width="800" height="560" fill="#f2eee8" />
      <rect
        x={x}
        y={y}
        width={w}
        height={d}
        fill={`url(#grid${id})`}
        stroke="#3b332d"
        strokeWidth="7"
      />
      <g
        fill={finish.color}
        fillOpacity=".55"
        stroke="#3b332d"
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
        <g stroke="#3b332d" fill="#f2eee8" strokeWidth="1.3">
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
          stroke="#3b332d"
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
        stroke="#f2eee8"
        strokeWidth="9"
        fill="none"
      />
      <path
        d={`M${x + 2} ${y + d}h${0.78 * scale}M${x + 0.78 * scale} ${y + d}a${0.78 * scale} ${0.78 * scale} 0 0 0 ${-0.78 * scale} ${-0.78 * scale}`}
        stroke="#3b332d"
        strokeWidth="1"
        fill="none"
      />
      <g stroke="#8d7a66" strokeWidth="1" fill="none">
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
        fontFamily="MosaSans, sans-serif"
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
        fontFamily="MosaSans, sans-serif"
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
export default function MosaLivingFive({
  style,
  heroImage = HERO,
  collectionImage = COLLECTION,
  supportingImage = SPACES,
  furnitureImage = FURNITURE,
  contactEmail = "hello@mosacusina.com",
  whatsappPhone = "212662585897",
  title = "Spaces for living",
  ink = "#2e2925",
  paper = "#f6f3f0",
  accent = "#6b5544",
}: Props) {
  const [activeService, setActiveService] = React.useState("Kitchens"),
    [roomView, setRoomView] = React.useState<"Plan" | "Photo">("Plan"),
    [stage, setStage] = React.useState(0),
    [contactMethod, setContactMethod] = React.useState<"WhatsApp" | "Email">("WhatsApp"),
    [wanted, setWanted] = React.useState<string[]>(["Kitchens"]),
    [brief, setBrief] = React.useState({name:"",email:"",country:"",city:"",budget:"",message:""}),
    [width, setWidth] = React.useState("4800"),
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
  collectionImage = collectionImage || COLLECTION;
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
  const phone = (whatsappPhone || "212662585897").replace(/\D/g, "");
  const phoneValid = /^[1-9]\d{7,14}$/.test(phone);
  const liveMessage = [
    "Hello Mosa Cucina,", "",
    "Project: " + (wanted.length ? wanted.join(", ") : "Choose a space"),
    "Request: " + intent, "Audience: " + audience,
    "Name: " + (brief.name.trim() || "Your name"),
    ...(contactMethod === "Email" ? ["Email: " + (brief.email.trim() || "Your email")] : []),
    ...(brief.country.trim() ? ["Country of residence: " + brief.country.trim()] : []),
    ...(brief.city.trim() ? ["Project city: " + brief.city.trim()] : []),
    ...(brief.budget.trim() ? ["Indicative budget: " + brief.budget.trim()] : []),
    ...(brief.message.trim() ? ["", brief.message.trim()] : []),
    ...(includePlan && dimensionsValid ? ["", "My concept plan:", summary] : [])
  ].join("\n");
  const serviceInfo = {
    Kitchens: {title:"Kitchens", image:collectionImage, alt:"Illustrative walnut kitchen and pale stone island", text:"Cabinets, fronts, islands and storage. Explore a layout around your room and the way you use it.", details:["Room layouts and everyday storage","Cabinet fronts, handles and surfaces","Appliances and finishing details"], request:"Discuss a project"},
    "Dressing rooms": {title:"Dressing rooms", image:supportingImage, alt:"Illustrative taupe and walnut dressing room with hanging space and drawers", text:"A place for the things you reach for every day. Start with your room, your clothes and your daily routine.", details:["Hanging space and open shelving","Drawers and everyday organisation","Materials that sit together"], request:"Dressing room enquiry"},
    Furniture: {title:"Furniture", image:furnitureImage, alt:"Illustrative walnut sideboard with pale stone top", text:"Pieces that bring a room together. Share what you have in mind and discuss the dimensions and details with Mosa.", details:["Storage pieces for your space","Proportions and practical details","Material and finish ideas"], request:"Furniture enquiry"}
  }[activeService]!;
  const projectStages = [
    {label:"Conversation",title:"Start with your ideas",text:"Talk about the room, your references and the way you want to use it. Your concept plan can help start the conversation.",action:"Discuss your project"},
    {label:"Measurements",title:"Bring the room into focus",text:"Review the dimensions and the layout with the team. The planner is an illustrative starting point for that discussion.",action:"Edit room dimensions"},
    {label:"Quote",title:"Talk through the choices",text:"Bring your layout, materials and questions together when you request a quote. This viewer does not calculate a price.",action:"Request a quote"},
    {label:"Next steps",title:"Agree what comes next",text:"Discuss the scope and the next steps with Mosa. Keep your room references and selected details together.",action:"Start a conversation"}
  ];
  React.useEffect(() => { setDraft(""); }, [brief, wanted, contactMethod]);
  function updateBrief(field: keyof typeof brief, value: string) {
    setBrief(previous => ({...previous,[field]:value}));
    setDraft("");
    if(errors[field]) setErrors(previous => {const next={...previous};delete next[field];return next;});
  }
  function handleAnchor(event: React.MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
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
  function prepareMessage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Record<string,string> = {};
    if(!brief.name.trim()) next.name = "Please enter your name.";
    if(!wanted.length) next.wanted = "Choose at least one project type.";
    if(contactMethod === "Email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(brief.email.trim())) next.email = "Enter a valid email address.";
    if(contactMethod === "Email" && !brief.message.trim()) next.message = "Tell us a little about your project.";
    if(contactMethod === "WhatsApp" && !phoneValid) next.method = "WhatsApp is unavailable. Choose email to continue.";
    if(includePlan && !dimensionsValid) next.plan = "Enter valid room dimensions or remove the plan summary.";
    setErrors(next);
    if(Object.keys(next).length) {
      setDraft("");
      const first=event.currentTarget.querySelector<HTMLElement>('[name="' + Object.keys(next)[0] + '"]');
      first?.focus();
      return;
    }
    setDraft(contactMethod === "WhatsApp"
      ? "https://wa.me/" + phone + "?text=" + encodeURIComponent(liveMessage)
      : "mailto:" + contactEmail + "?subject=" + encodeURIComponent("Mosa Cucina — " + intent) + "&body=" + encodeURIComponent(liveMessage));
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
          aria-describedby={!dimensionsValid ? (hero ? "mosa-study-dimension-error" : "mosa-planner-dimension-error") : undefined}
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
          aria-describedby={!dimensionsValid ? (hero ? "mosa-study-dimension-error" : "mosa-planner-dimension-error") : undefined}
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
      className="mosa-five mosa-living"
      style={
        {
          ...style,
          width: "100%",
          height: "auto",
          color: ink,
          background: paper,
          "--mosa-ink": ink,
          "--mosa-paper": paper,
          "--mosa-focus": accent,
        } as React.CSSProperties
      }
    >
      <style>{CSS}</style>
      <a className="mosa-skip" href="#mosa-planner">
        Skip to the room planner
      </a>
      <section className="mosa-hero" id="mosa-top" aria-labelledby="mosa-title">
        <div className="mosa-hero-scene">
          <img src={heroImage} alt="Illustrative walnut kitchen with a travertine island, three stools and a garden-facing glass wall" fetchPriority="high" width={1940} height={810} />
        </div>
        <header className="mosa-header">
          <a className="mosa-wordmark" href="#mosa-top" aria-label="Mosa Cucina home"><strong>Mosa</strong> Cucina</a>
          <nav aria-label="Main navigation">
            <a href="#mosa-services" onClick={() => setActiveService("Kitchens")}>Kitchens</a>
            <a href="#mosa-services" onClick={() => setActiveService("Dressing rooms")}>Dressing rooms</a>
            <a href="#mosa-services" onClick={() => setActiveService("Furniture")}>Furniture</a>
            <a href="#mosa-planner" onClick={event => {event.preventDefault();startPlan();}}>Planner</a>
            <a href="#mosa-contact">Contact</a>
          </nav>
        </header>
        <div className="mosa-hero-copy">
          <h1 id="mosa-title">{title}</h1>
          <p>Kitchens, dressing rooms and furniture for your space.</p>
          <div className="mosa-actions"><button className="mosa-button primary" onClick={() => enquire("Discuss a project")}>Start a project <Arrow /></button></div>
        </div>
      </section>
      <section className="mosa-collections" aria-labelledby="mosa-collections-title">
        <h2 id="mosa-collections-title">Explore the collections</h2>
        <div className="mosa-collections-grid">
          <div>
            <a className="mosa-collection-link mosa-collection-kitchen" href="#mosa-services" aria-label="Explore kitchens" onClick={() => setActiveService("Kitchens")}>
              <img src={collectionImage} alt="Illustrative kitchen with walnut cabinets, pale stone island and garden daylight" width={2172} height={724} loading="lazy" />
              <span className="mosa-collection-label"><strong>Kitchens</strong><Arrow /></span>
            </a>
            <div className="mosa-collection-audiences">
              <button className="mosa-button" onClick={() => enquire("Request a consultation","For my home")}>For home <Arrow /></button>
              <button className="mosa-button" onClick={() => enquire("Trade project enquiry","For a trade project")}>For trade <Arrow /></button>
            </div>
          </div>
          <a className="mosa-collection-link mosa-collection-dressing" href="#mosa-services" aria-label="Explore dressing rooms" onClick={() => setActiveService("Dressing rooms")}>
            <img src={supportingImage} alt="Illustrative taupe and walnut dressing room with open shelving, hanging space and an upholstered ottoman" width={1732} height={908} loading="lazy" />
            <span className="mosa-collection-label"><strong>Dressing rooms</strong><Arrow /></span>
          </a>
        </div>
      </section>
      <section className="mosa-section mosa-room-intro" aria-labelledby="mosa-room-intro-title">
        <div className="mosa-section-heading">
          <div><h2 id="mosa-room-intro-title">Your room, from the start</h2><p>Begin with the room dimensions. Explore a concept plan, then take the same choices into 3D.</p></div>
          <div className="mosa-room-actions"><button className="mosa-button primary" onClick={startPlan}>Start my plan <Arrow /></button><button className="mosa-text-link" onClick={() => enquire("Request a consultation")}>Request a consultation <Arrow /></button></div>
        </div>
        <div className="mosa-room-study" data-ui="room-study">
          <div className="mosa-room-view">{roomView === "Plan" ? <Plan2D config={config} /> : <img src={heroImage} alt="Illustrative architectural kitchen reference; separate from the parametric room model" loading="lazy" />}</div>
          <div className="mosa-room-toolbar"><div><strong>A room to explore</strong><span>Concept dimensions and layout</span></div>{inputPair(true)}<div className="mosa-segment" aria-label="Room study view"><button aria-pressed={roomView === "Plan"} onClick={() => setRoomView("Plan")}>Plan</button><button aria-pressed={roomView === "Photo"} onClick={() => setRoomView("Photo")}>Room image</button></div><button className="mosa-text-link" onClick={()=>{setView("3D");startPlan();}}>Open 3D planner <Arrow /></button></div>
          {!dimensionsValid && <p id="mosa-study-dimension-error" className="mosa-error" role="status" style={{padding:"0 28px 22px"}}>Use 2,600–8,000 mm width and 2,600–7,000 mm length.</p>}
        </div>
      </section>
      <section className="mosa-section mosa-service-section" id="mosa-services" aria-labelledby="mosa-services-title">
        <div className="mosa-section-heading"><h2 id="mosa-services-title">Spaces that work together</h2><p>Kitchens, dressing rooms and furniture for one home or a wider project. Explore the room you have in mind.</p></div>
        <div className="mosa-service-index">
          <div className="mosa-service-menu" aria-label="Explore Mosa services">{["Kitchens","Dressing rooms","Furniture"].map(service=><button key={service} aria-pressed={activeService===service} onClick={()=>setActiveService(service)}>{service}<span aria-hidden="true">{activeService===service && <Arrow />}</span></button>)}</div>
          <article className="mosa-service-feature" aria-label={serviceInfo.title}>
            <img src={serviceInfo.image} alt={serviceInfo.alt} loading="lazy" />
            <div className="mosa-service-description"><h3>{serviceInfo.title}</h3><p>{serviceInfo.text}</p><ul>{serviceInfo.details.map(detail=><li key={detail}>{detail}</li>)}</ul><button className="mosa-text-link" onClick={()=>{setWanted([activeService]);enquire(serviceInfo.request);}}>Discuss this space <Arrow /></button></div>
          </article>
        </div>
        <p className="mosa-image-note">Illustrative room studies, offered as a starting point for your own project.</p>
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
                  <p id="mosa-planner-dimension-error" className="mosa-error" role="status">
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
      <section className="mosa-section mosa-project-process" id="mosa-process" aria-labelledby="mosa-process-title">
        <div className="mosa-section-heading"><h2 id="mosa-process-title">A project, step by step</h2><p>Keep the same room and the same choices in view as you prepare a conversation with Mosa.</p></div>
        <div className="mosa-process-shell" data-ui="project-stages">
          <div className="mosa-stage-menu" aria-label="Project topics">{projectStages.map((item,index)=><button key={item.label} aria-pressed={stage===index} onClick={()=>setStage(index)}>{item.label}</button>)}</div>
          <div className="mosa-stage-content">
            <div className="mosa-stage-copy" aria-live="polite"><h3>{projectStages[stage].title}</h3><p>{projectStages[stage].text}</p><button className="mosa-button primary" onClick={()=>stage===1?startPlan():enquire(stage===2?"Request a quote":"Discuss a project",undefined,true)}>{projectStages[stage].action}<Arrow /></button></div>
            <div className="mosa-stage-visual">{stage===3?<img src={heroImage} alt="Illustrative kitchen reference for a project conversation" loading="lazy" />:stage===2?<div className="mosa-stage-summary"><h3>Your concept choices</h3><dl><div><dt>Room</dt><dd>{width || "—"} × {depth || "—"} mm</dd></div><div><dt>Layout</dt><dd>{layout}</dd></div><div><dt>Finish</dt><dd>{finish}</dd></div><div><dt>Handles</dt><dd>{brass?"Brass":"Graphite"}</dd></div></dl><p>For discussion with Mosa. This is not a quotation.</p></div>:<Plan2D config={config} />}</div>
          </div>
        </div>
      </section>
      <div className="mosa-finish-ribbon" aria-label="Try a concept finish">{FINISHES.map(f=><button key={f.name} aria-pressed={finish===f.name} onClick={()=>{setFinish(f.name);startPlan();}}><span style={{backgroundImage:"url("+MATERIALS+")",backgroundPosition:f.position,backgroundSize:"300% 100%"}} /><strong>{f.name}</strong><Arrow /></button>)}</div>
      <section className="mosa-section mosa-contact mosa-project-brief" ref={contact} id="mosa-contact" aria-labelledby="mosa-contact-title">
        <div className="mosa-contact-copy">
          <h2 id="mosa-contact-title">Describe your project</h2>
          <p>Put your room, references and questions into one clear message. Your draft takes shape as you fill in the project sheet.</p>
          <div className="mosa-message-preview" role="region" aria-label="Message preview"><div><strong>Your message</strong><span>{contactMethod==="WhatsApp"?"WhatsApp draft":"Email draft"}</span></div><p>{liveMessage}</p></div>
          <div className="mosa-contact-actions"><button className="mosa-text-link" onClick={()=>enquire("Request a consultation")}>Request a consultation <Arrow /></button><button className="mosa-text-link" onClick={()=>enquire("Request a quote")}>Request a quote <Arrow /></button></div>
          <a className="mosa-email" href={"mailto:"+contactEmail}>{contactEmail}</a>
          <p className="mosa-small">WhatsApp: +{phone}</p>
        </div>
        <form ref={formRef} onSubmit={prepareMessage} noValidate>
          <div className="mosa-brief-heading"><h3>Project sheet</h3><div className="mosa-segment" aria-label="Contact method">{(["WhatsApp","Email"] as const).map(method=><button key={method} name="method" type="button" aria-pressed={contactMethod===method} onClick={()=>{setContactMethod(method);setErrors({});setDraft("");}}>{method}</button>)}</div></div>
          {errors.method && <p className="mosa-error" role="status">{errors.method}</p>}
          <fieldset className="mosa-brief-services"><legend>Your project</legend>{["Kitchens","Dressing rooms","Furniture"].map(service=><label key={service}><input name="wanted" type="checkbox" checked={wanted.includes(service)} onChange={event=>{setWanted(previous=>event.target.checked?[...previous,service]:previous.filter(item=>item!==service));setErrors(previous=>{const next={...previous};delete next.wanted;return next;});}} />{service}</label>)}{errors.wanted && <p className="mosa-error" role="status">{errors.wanted}</p>}</fieldset>
          <label>Your name<input name="name" aria-label="Your name" autoComplete="name" value={brief.name} onChange={event=>updateBrief("name",event.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name?"mosa-name-error":undefined} />{errors.name && <span id="mosa-name-error" className="mosa-error">{errors.name}</span>}</label>
          {contactMethod==="Email" && <label>Email address<input name="email" aria-label="Email address" type="email" autoComplete="email" value={brief.email} onChange={event=>updateBrief("email",event.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email?"mosa-email-error":undefined} />{errors.email && <span id="mosa-email-error" className="mosa-error">{errors.email}</span>}</label>}
          <div className="mosa-form-row"><label>Country of residence <span className="mosa-optional">Optional</span><input name="country" aria-label="Country of residence" autoComplete="country-name" value={brief.country} onChange={event=>updateBrief("country",event.target.value)} /></label><label>Project city <span className="mosa-optional">Optional</span><input name="city" aria-label="Project city" value={brief.city} onChange={event=>updateBrief("city",event.target.value)} /></label></div>
          <label>Indicative budget <span className="mosa-optional">Optional, including currency</span><input name="budget" aria-label="Indicative budget" value={brief.budget} onChange={event=>updateBrief("budget",event.target.value)} /></label>
          <div className="mosa-form-row"><label>I’d like to<select value={intent} onChange={event=>{setIntent(event.target.value);setDraft("");}}>{["Discuss a project","Request a consultation","Request a quote","Discuss my room plan","Dressing room enquiry","Furniture enquiry","Trade project enquiry"].map(item=><option key={item}>{item}</option>)}</select></label><label>This project is<select value={audience} onChange={event=>{setAudience(event.target.value);setDraft("");}}><option>For my home</option><option>For a trade project</option></select></label></div>
          <label>Tell us about your project<textarea name="message" aria-label="Tell us about your project" rows={4} value={brief.message} onChange={event=>updateBrief("message",event.target.value)} placeholder="Your space, references and what you’d like to discuss…" aria-invalid={!!errors.message} aria-describedby={errors.message?"mosa-message-error":undefined} />{errors.message && <span id="mosa-message-error" className="mosa-error">{errors.message}</span>}</label>
          <label className="mosa-checkbox"><input name="plan" type="checkbox" checked={includePlan} onChange={event=>{setIncludePlan(event.target.checked);setDraft("");}} aria-invalid={includePlan&&!dimensionsValid} aria-describedby={includePlan&&!dimensionsValid?"mosa-plan-error":undefined} />Include my current concept-plan summary</label>
          {includePlan&&!dimensionsValid && <p id="mosa-plan-error" className="mosa-error">Enter valid room dimensions in the planner, or clear the plan-summary checkbox.</p>}
          <button className="mosa-button primary" type="submit">Prepare {contactMethod==="WhatsApp"?"WhatsApp":"email"} message <Arrow /></button>
          <p className="mosa-small">Your message opens as a draft. You send it in WhatsApp or your email app.</p>
          {draft && <div className="mosa-draft" role="status"><p>Your message is ready.</p><a className="mosa-text-link" href={draft} target={contactMethod==="WhatsApp"?"_blank":undefined} rel={contactMethod==="WhatsApp"?"noopener noreferrer":undefined}>{contactMethod==="WhatsApp"?"Open WhatsApp draft":"Open your email draft"}<Arrow /></a></div>}
        </form>
      </section>
      <footer className="mosa-footer">
        <a className="mosa-wordmark" href="#mosa-top">
          <strong>Mosa</strong> Cucina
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
addPropertyControls(MosaLivingFive, {
  title: {
    type: ControlType.String,
    title: "Headline",
    defaultValue: "Spaces for living",
    displayTextArea: true,
  },
  heroImage: { type: ControlType.Image, title: "Hero image" },
  collectionImage: { type: ControlType.Image, title: "Kitchen collection" },
  supportingImage: { type: ControlType.Image, title: "Dressing image" },
  furnitureImage: { type: ControlType.Image, title: "Furniture image" },
  contactEmail: {
    type: ControlType.String,
    title: "Contact email",
    defaultValue: "hello@mosacusina.com",
  },
  whatsappPhone: { type: ControlType.String, title: "WhatsApp", defaultValue: "212662585897" },
  ink: { type: ControlType.Color, title: "Ink", defaultValue: "#2e2925" },
  paper: { type: ControlType.Color, title: "Paper", defaultValue: "#f6f3f0" },
  accent: { type: ControlType.Color, title: "Focus", defaultValue: "#6b5544" },
});

const CSS = `
@font-face{font-family:MosaSans;src:url('https://framerusercontent.com/assets/QxZJGReFWClL9XN5Z9ELmog7M20.woff2') format('woff2');font-style:normal;font-weight:100 900;font-display:swap}
.mosa-five{--mosa-ink:#2e2925;--mosa-paper:#f6f3f0;--mosa-focus:#6b5544;--mosa-body:#5b534c;--mosa-line:#b9afa5;--mosa-panel:#fcfaf7;--mosa-soft:#e9e3dc;--mosa-light:#faf8f4;--mosa-error:#853b2e;--mosa-ease:cubic-bezier(.16,1,.3,1);position:relative;isolation:isolate;overflow:clip;color-scheme:light;container-type:inline-size;font-family:MosaSans,Onest,sans-serif;font-size:16px;font-weight:400;line-height:1.6;caret-color:var(--mosa-ink);scrollbar-color:#9b8c7d var(--mosa-soft)}
.mosa-five *{box-sizing:border-box}.mosa-five ::selection{background:#d7c6b5;color:var(--mosa-ink)}
.mosa-five h1,.mosa-five h2,.mosa-five h3,.mosa-five p{margin:0}.mosa-five h1,.mosa-five h2,.mosa-five h3{font-family:MosaSans,Onest,sans-serif;letter-spacing:-.035em;text-wrap:balance}.mosa-five h2{font-size:clamp(32px,3.05cqw,48px);line-height:1.12;font-weight:550}.mosa-five h3{font-size:clamp(25px,2.3cqw,34px);font-weight:550;line-height:1.2}.mosa-five p{max-width:65ch;text-wrap:pretty}.mosa-five em{font-style:normal}
.mosa-five button,.mosa-five input,.mosa-five select,.mosa-five textarea{font:inherit;color:inherit}.mosa-five button{border:0;background:none;cursor:pointer}.mosa-five button:disabled{cursor:not-allowed;opacity:.42}.mosa-five a{color:inherit;text-underline-offset:6px}.mosa-five :focus-visible{outline:3px solid var(--mosa-focus);outline-offset:5px}.mosa-five img{display:block;width:100%;max-width:100%}.mosa-five section[id]{scroll-margin-top:24px}
.mosa-five .mosa-skip{position:absolute;z-index:20;left:24px;top:-100px;background:var(--mosa-panel);padding:12px 20px}.mosa-five .mosa-skip:focus{top:12px}
.mosa-five .mosa-hero{position:relative;width:100%;aspect-ratio:1487/621;background:#d7cfc5;container-type:inline-size}.mosa-five .mosa-hero-scene{position:absolute;inset:0;overflow:hidden}.mosa-five .mosa-hero-scene>img{width:100%;height:100%;object-fit:cover;animation:mosa5-room-settle 850ms var(--mosa-ease) both}
.mosa-five .mosa-hero-scene:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(247,245,241,.68) 0%,rgba(247,245,241,.56) 27%,rgba(247,245,241,.22) 40%,rgba(247,245,241,0) 55%);pointer-events:none} /* taste-skill-ignore: neutral photo scrim for legible dark copy, matching the supplied reference; allowed photo exception. */
.mosa-five .mosa-header{position:absolute;left:6.18%;right:4.57%;top:.68cqw;z-index:2;display:flex;align-items:center;gap:3cqw}.mosa-five .mosa-wordmark{font-size:clamp(24px,2.57cqw,42px);font-weight:350;line-height:1.12;letter-spacing:-.04em;text-decoration:none;white-space:nowrap}.mosa-five .mosa-wordmark>strong{font-weight:700}.mosa-five .mosa-header nav{display:flex;align-items:center;gap:3.15cqw;margin-left:auto;font-size:clamp(13px,1.4cqw,22px);font-weight:450;line-height:1.2}.mosa-five .mosa-header nav a{display:inline-flex;align-items:center;min-height:42px;text-decoration:none;white-space:nowrap;transition:opacity 180ms ease}.mosa-five .mosa-header nav a:hover{opacity:.6}
.mosa-five .mosa-hero-copy{position:absolute;left:5.11%;top:33.3%;z-index:1;width:53%}.mosa-five .mosa-hero-copy h1{font-size:4.3cqw;line-height:1.04;font-weight:650;letter-spacing:-.035em;white-space:nowrap}.mosa-five .mosa-hero-copy>p{font-size:clamp(16px,1.4cqw,23px);font-weight:450;line-height:1.4;margin-top:.72cqw;max-width:none}.mosa-five .mosa-actions{display:flex;align-items:center;gap:24px;flex-wrap:wrap}.mosa-five .mosa-hero-copy .mosa-actions{margin-top:1.47cqw}
.mosa-five .mosa-button{display:inline-flex;align-items:center;justify-content:space-between;gap:24px;min-height:48px;padding:12px 23px;background:transparent;border:1px solid currentColor;border-radius:0;text-decoration:none;font-size:16px;font-weight:550;line-height:1.3;transition:background-color 180ms ease,color 180ms ease,transform 180ms var(--mosa-ease)}.mosa-five .mosa-button.primary{background:var(--mosa-ink);color:var(--mosa-light);border-color:var(--mosa-ink)}.mosa-five .mosa-button:hover:not(:disabled){background:#e6ded5}.mosa-five .mosa-button.primary:hover:not(:disabled){background:#4b4036;border-color:#4b4036}.mosa-five .mosa-button:active:not(:disabled){transform:translateY(1px)}.mosa-five .mosa-button>svg,.mosa-five .mosa-text-link>svg{flex-shrink:0;transition:transform 180ms var(--mosa-ease)}.mosa-five .mosa-button:hover:not(:disabled)>svg,.mosa-five .mosa-text-link:hover>svg{transform:translateX(4px)} /* taste-skill-ignore: the user reference explicitly uses outlined For home and For trade controls. */
.mosa-five .mosa-hero-copy .mosa-button{font-size:clamp(15px,1.35cqw,23px);white-space:nowrap;width:16.4cqw;min-width:185px;min-height:44px;height:3.77cqw;padding:.7cqw 1.9cqw;gap:14px}.mosa-five .mosa-hero-copy .mosa-button>svg{width:1.6cqw;min-width:22px}
.mosa-five .mosa-collections{padding:2.22cqw 4.57% 1.48cqw;background:var(--mosa-paper)}.mosa-five .mosa-collections h2{font-size:clamp(30px,2.96cqw,48px);font-weight:550;line-height:1.12;letter-spacing:-.035em;margin-bottom:1.2cqw;max-width:none}.mosa-five .mosa-collections-grid{display:grid;grid-template-columns:1.605fr 1fr;align-items:start;gap:1.61cqw}.mosa-five .mosa-collection-link{position:relative;display:block;overflow:hidden;text-decoration:none;color:#fff;background:#5e5147;isolation:isolate}.mosa-five .mosa-collection-link>img{width:100%;height:100%;object-fit:cover;transition:transform 600ms var(--mosa-ease)}.mosa-five .mosa-collection-kitchen{aspect-ratio:817/252}.mosa-five .mosa-collection-dressing{aspect-ratio:509/267}.mosa-five .mosa-collection-label{position:absolute;left:1.6cqw;top:1.05cqw;display:flex;flex-direction:column;gap:.55cqw;z-index:1}.mosa-five .mosa-collection-label strong{font-size:clamp(20px,1.93cqw,32px);font-weight:550;line-height:1.2;letter-spacing:-.025em}.mosa-five .mosa-collection-label>svg{width:1.8cqw;min-width:22px;transition:transform 180ms var(--mosa-ease)}.mosa-five .mosa-collection-link:hover .mosa-collection-label>svg{transform:translateX(5px)}
.mosa-five .mosa-collection-audiences{display:flex;align-items:center;gap:1.61cqw;margin-top:1.12cqw}.mosa-five .mosa-collection-audiences .mosa-button{font-size:clamp(15px,1.21cqw,20px);font-weight:550;width:13.79cqw;min-width:156px;height:3.03cqw;min-height:44px;padding:.55cqw 1.75cqw}
.mosa-five .mosa-section{width:100%;max-width:1720px;margin-inline:auto;padding:100px 4.57%}.mosa-five .mosa-section-heading{display:flex;align-items:flex-end;justify-content:space-between;gap:8%;margin-bottom:44px}.mosa-five .mosa-section-heading h2{max-width:18ch}.mosa-five .mosa-section-heading>p{max-width:44ch;color:var(--mosa-body);font-size:17px;line-height:1.65}.mosa-five .mosa-text-link{display:inline-flex;align-items:center;gap:18px;min-height:44px;padding:9px 0;font-size:15px;font-weight:500;line-height:1.4;text-decoration:none;transition:opacity 180ms ease}.mosa-five .mosa-text-link:hover{opacity:.68}.mosa-five .mosa-image-note{font-size:13px;line-height:1.6;color:var(--mosa-body);margin-top:22px}.mosa-five .mosa-room-intro .mosa-section-heading>div:first-child{max-width:62%}.mosa-five .mosa-room-intro .mosa-section-heading p{font-size:17px;color:var(--mosa-body);margin-top:22px;max-width:50ch}.mosa-five .mosa-room-actions{display:flex;flex-direction:column;align-items:flex-start;gap:8px}.mosa-five .mosa-room-study{background:var(--mosa-soft)}.mosa-five .mosa-room-view{height:460px;overflow:hidden;position:relative}.mosa-five .mosa-room-view>.mosa-plan-svg{height:100%;max-height:100%}.mosa-five .mosa-room-view>img{width:100%;height:100%;object-fit:cover}.mosa-five .mosa-room-toolbar{display:flex;align-items:center;justify-content:space-between;gap:28px;padding:24px 28px}.mosa-five .mosa-room-toolbar>div:first-child{display:flex;flex-direction:column;gap:4px;max-width:22ch}.mosa-five .mosa-room-toolbar strong{font-size:17px;font-weight:550;line-height:1.35}.mosa-five .mosa-room-toolbar span{font-size:13px;color:var(--mosa-body)}.mosa-five .mosa-room-toolbar .mosa-dimension-pair{max-width:245px}.mosa-five .mosa-room-toolbar .mosa-text-link{font-size:14px;white-space:nowrap}
.mosa-five .mosa-service-section{padding-top:0}.mosa-five .mosa-service-index{display:grid;grid-template-columns:.78fr 1.22fr;align-items:center;gap:7%}.mosa-five .mosa-service-menu{display:flex;flex-direction:column;gap:10px}.mosa-five .mosa-service-menu>button{display:flex;align-items:center;justify-content:space-between;gap:20px;min-height:60px;padding:12px 0;font-size:clamp(30px,3.35cqw,52px);line-height:1.1;font-weight:450;letter-spacing:-.035em;text-align:left;color:#84776b;transition:color 180ms}.mosa-five .mosa-service-menu>button[aria-pressed=true],.mosa-five .mosa-service-menu>button:hover{color:var(--mosa-ink)}.mosa-five .mosa-service-menu>button>span{min-width:26px}.mosa-five .mosa-service-feature{min-width:0;position:relative}.mosa-five .mosa-service-feature>img{height:420px;object-fit:cover}.mosa-five .mosa-service-description{background:var(--mosa-panel);position:relative;width:88%;margin:-76px 0 0 -25px;padding:28px 32px}.mosa-five .mosa-service-description h3{font-size:27px;margin-bottom:16px}.mosa-five .mosa-service-description p{font-size:16px;color:var(--mosa-body)}.mosa-five .mosa-service-description ul{padding:0;margin:18px 0 8px;list-style:none;display:flex;flex-direction:column;gap:7px}.mosa-five .mosa-service-description li{font-size:14px;color:var(--mosa-body);line-height:1.5}
.mosa-five .mosa-planner-section{max-width:none;background:#e7e1da;padding-top:85px;padding-bottom:65px}.mosa-five .mosa-planner-section>.mosa-section-heading,.mosa-five .mosa-planner-shell,.mosa-five .mosa-model-note,.mosa-five .mosa-status{max-width:1500px;margin-inline:auto}.mosa-five .mosa-planner-shell{background:var(--mosa-panel)}.mosa-five .mosa-planner-top{display:flex;align-items:center;justify-content:space-between;gap:24px;background:#f1ede7;padding:23px 28px}.mosa-five .mosa-planner-top>div:first-child{display:flex;flex-direction:column;gap:5px}.mosa-five .mosa-planner-top strong{font-size:18px;font-weight:550}.mosa-five .mosa-planner-top span{font-size:14px;color:var(--mosa-body);font-variant-numeric:tabular-nums}.mosa-five .mosa-planner-top i{display:inline-block;width:3px;height:3px;background:#8b7b6c;border-radius:50%;margin:0 10px;vertical-align:middle}.mosa-five .mosa-segment{display:flex;gap:3px;background:#e3dbd2;padding:4px;border-radius:2px}.mosa-five .mosa-segment button{min-height:42px;padding:9px 18px;font-size:14px;line-height:1.35;border-radius:0;transition:background-color 180ms,color 180ms;white-space:nowrap}.mosa-five .mosa-segment button[aria-pressed=true]{background:var(--mosa-ink);color:var(--mosa-light)}.mosa-five .mosa-segment button:hover:not([aria-pressed=true]){background:#d3c6ba}
.mosa-five .mosa-planner-body{display:grid;grid-template-columns:285px minmax(0,1fr);min-height:620px}.mosa-five .mosa-planner-controls{padding:27px 24px;background:#f1ede7}.mosa-five .mosa-planner-controls fieldset{border:0;padding:0;margin:0 0 29px;min-width:0}.mosa-five .mosa-planner-controls fieldset:last-child{margin:0}.mosa-five .mosa-planner-controls legend{font-size:14px;font-weight:600;padding:0;margin-bottom:12px}.mosa-five .mosa-dimension-pair{display:flex;gap:12px}.mosa-five .mosa-dimension-pair label{flex:1;min-width:0;font-size:14px;line-height:1.5}.mosa-five .mosa-dimension-pair label>span{font-size:13px}.mosa-five .mosa-dimension-pair input{display:block;width:100%;min-width:0;min-height:44px;margin-top:5px;padding:9px;border:1px solid var(--mosa-line);border-radius:0;background:var(--mosa-panel);font-size:16px;line-height:1.4;font-variant-numeric:tabular-nums}.mosa-five .mosa-choice-row{display:flex;gap:6px;flex-wrap:wrap}.mosa-five .mosa-choice-row button{min-height:42px;padding:9px 11px;font-size:13px;line-height:1.3;border:1px solid var(--mosa-line);transition:background-color 180ms,border-color 180ms}.mosa-five .mosa-choice-row button[aria-pressed=true]{background:#d8cdc1;border-color:#6b5544}.mosa-five .mosa-choice-row button:hover:not(:disabled){background:#e4d9ce} /* taste-skill-ignore: borders belong to the real data-ui room-planner inputs and camera controls. */
.mosa-five .mosa-finish-choices{display:flex;gap:17px}.mosa-five .mosa-finish-choices button{display:flex;flex-direction:column;align-items:center;gap:9px;min-height:70px;padding:3px 0;font-size:13px;line-height:1.4}.mosa-five .mosa-finish-choices button>span{display:block;width:42px;height:42px;outline:1px solid var(--mosa-line);transition:transform 180ms var(--mosa-ease)}.mosa-five .mosa-finish-choices button[aria-pressed=true]>span{outline:2px solid var(--mosa-ink);outline-offset:3px}.mosa-five .mosa-finish-choices button:hover>span{transform:translateY(-2px)}.mosa-five .mosa-checkbox{display:flex!important;align-items:center;gap:10px;min-height:38px;margin:0 0 5px!important;font-size:14px!important;line-height:1.5}.mosa-five .mosa-checkbox input{width:18px!important;height:18px!important;min-height:0!important;padding:0!important;margin:0!important;accent-color:var(--mosa-ink);flex-shrink:0}
.mosa-five .mosa-planner-display{position:relative;min-width:0;min-height:620px;background:#f2eee8;overflow:hidden}.mosa-five .mosa-plan-svg{display:block;width:100%;height:100%;max-height:700px}.mosa-five .mosa-three{position:relative;width:100%;height:100%;min-height:620px}.mosa-five .mosa-three>canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab;transition:opacity 180ms}.mosa-five .mosa-three>canvas:active{cursor:grabbing}.mosa-five .mosa-camera-tools{position:absolute;left:50%;bottom:55px;transform:translateX(-50%);display:flex;z-index:2;white-space:nowrap;background:var(--mosa-panel);border:1px solid var(--mosa-line)}.mosa-five .mosa-camera-tools button{display:flex;align-items:center;justify-content:center;min-width:42px;height:42px;padding:8px 12px;font-size:13px;transition:background-color 180ms}.mosa-five .mosa-camera-tools button+button{border-left:1px solid var(--mosa-line)}.mosa-five .mosa-camera-tools button:hover{background:var(--mosa-soft)}.mosa-five .mosa-view-help{position:absolute;left:14px;right:14px;bottom:15px;max-width:none;margin:0;font-size:13px;line-height:1.4;text-align:center;color:var(--mosa-body);pointer-events:none}.mosa-five .mosa-scene-fallback{position:absolute;inset:0}.mosa-five .mosa-scene-fallback>p{position:absolute;bottom:115px;left:20px;right:20px;background:var(--mosa-panel);padding:10px;text-align:center;font-size:14px}.mosa-five .mosa-hidden-plan{position:absolute;left:-9999px;width:800px;height:560px;pointer-events:none}.mosa-five .mosa-planner-bottom{display:flex;align-items:center;justify-content:space-between;gap:24px;padding:23px 28px;background:#f1ede7}.mosa-five .mosa-planner-bottom>p{font-size:14px;color:var(--mosa-body)}.mosa-five .mosa-planner-bottom>div{display:flex;align-items:center;gap:26px}.mosa-five .mosa-planner-bottom .mosa-button,.mosa-five .mosa-planner-bottom .mosa-text-link{font-size:14px}.mosa-five .mosa-model-note{font-size:13px;line-height:1.65;color:var(--mosa-body);margin-top:20px}.mosa-five .mosa-status{font-size:14px;line-height:1.5;min-height:22px;margin-top:8px}.mosa-five .mosa-error{display:block;color:var(--mosa-error)!important;font-size:13px!important;line-height:1.5!important;margin-top:8px!important}.mosa-five .mosa-field-note{font-size:13px;line-height:1.5;color:var(--mosa-body);margin-top:10px}.mosa-five input[aria-invalid=true],.mosa-five textarea[aria-invalid=true]{border-color:#a04e3b} /* taste-skill-ignore: borders belong to the real data-ui room-planner inputs and camera controls. */
.mosa-five .mosa-project-process{padding-top:95px;padding-bottom:85px}.mosa-five .mosa-process-shell{background:var(--mosa-soft)}.mosa-five .mosa-stage-menu{display:flex;gap:5px;padding:9px;background:#e0d7ce}.mosa-five .mosa-stage-menu button{flex:1;min-height:48px;padding:12px 17px;font-size:15px;font-weight:500;transition:background-color 180ms,color 180ms}.mosa-five .mosa-stage-menu button[aria-pressed=true]{background:var(--mosa-ink);color:var(--mosa-light)}.mosa-five .mosa-stage-menu button:hover:not([aria-pressed=true]){background:#f4eee7}.mosa-five .mosa-stage-content{display:grid;grid-template-columns:.9fr 1.1fr;min-height:390px}.mosa-five .mosa-stage-copy{display:flex;flex-direction:column;align-items:flex-start;padding:40px 36px}.mosa-five .mosa-stage-copy h3{font-size:30px;max-width:17ch}.mosa-five .mosa-stage-copy p{font-size:16px;color:var(--mosa-body);margin-top:22px;margin-bottom:30px;max-width:40ch}.mosa-five .mosa-stage-copy .mosa-button{margin-top:auto;font-size:14px}.mosa-five .mosa-stage-visual{min-width:0;min-height:390px;background:#f2eee8;display:flex;align-items:center;overflow:hidden}.mosa-five .mosa-stage-visual>.mosa-plan-svg{height:100%;max-height:450px}.mosa-five .mosa-stage-visual>img{width:100%;height:100%;min-height:390px;object-fit:cover;object-position:67% center}.mosa-five .mosa-stage-summary{width:100%;padding:34px}.mosa-five .mosa-stage-summary h3{font-size:27px;margin-bottom:26px}.mosa-five .mosa-stage-summary dl{margin:0;display:flex;flex-direction:column;gap:18px}.mosa-five .mosa-stage-summary dl>div{display:flex;justify-content:space-between;gap:26px}.mosa-five .mosa-stage-summary dt{font-size:14px;color:var(--mosa-body)}.mosa-five .mosa-stage-summary dd{font-size:16px;text-align:right;margin:0;font-variant-numeric:tabular-nums}.mosa-five .mosa-stage-summary>p{font-size:13px;color:var(--mosa-body);line-height:1.6;margin-top:30px}
.mosa-five .mosa-finish-ribbon{display:grid;grid-template-columns:repeat(3,1fr);background:var(--mosa-soft)}.mosa-five .mosa-finish-ribbon>button{position:relative;display:flex;align-items:center;justify-content:space-between;gap:18px;isolation:isolate;overflow:hidden;height:105px;padding:20px 28px}.mosa-five .mosa-finish-ribbon>button>span{position:absolute;inset:0;z-index:-1;opacity:.5;transition:opacity 180ms}.mosa-five .mosa-finish-ribbon strong{font-size:18px;font-weight:550;background:var(--mosa-paper);padding:7px 11px}.mosa-five .mosa-finish-ribbon>button[aria-pressed=true]>span,.mosa-five .mosa-finish-ribbon>button:hover>span{opacity:1}.mosa-five .mosa-finish-ribbon>button>svg{background:var(--mosa-paper);box-sizing:content-box;padding:9px}
.mosa-five .mosa-project-brief{display:grid;grid-template-columns:1fr 1.13fr;align-items:start;gap:7%;background:var(--mosa-paper);max-width:1720px}.mosa-five .mosa-contact-copy h2{max-width:14ch}.mosa-five .mosa-contact-copy>p{font-size:17px;line-height:1.65;color:var(--mosa-body);margin-top:24px;max-width:43ch}.mosa-five .mosa-message-preview{margin-top:30px;background:var(--mosa-ink);color:var(--mosa-light)}.mosa-five .mosa-message-preview>div{display:flex;align-items:center;justify-content:space-between;gap:18px;background:#4c4138;padding:18px 22px}.mosa-five .mosa-message-preview strong{font-size:16px;font-weight:500}.mosa-five .mosa-message-preview span{font-size:12px;color:#e9e0d7}.mosa-five .mosa-message-preview>p{font-size:14px;line-height:1.75;white-space:pre-wrap;overflow-wrap:anywhere;max-width:none;min-height:240px;padding:24px 22px}.mosa-five .mosa-contact-actions{display:flex;flex-direction:column;align-items:flex-start;gap:3px;margin:22px 0 18px}.mosa-five .mosa-email{display:inline-block;font-size:20px;letter-spacing:-.02em;margin:15px 0;overflow-wrap:anywhere}.mosa-five .mosa-small{font-size:13px;line-height:1.65;color:var(--mosa-body);margin-top:17px}
.mosa-five .mosa-project-brief form{min-width:0;background:var(--mosa-panel);padding:30px}.mosa-five .mosa-brief-heading{display:flex;align-items:center;justify-content:space-between;gap:24px;margin-bottom:27px}.mosa-five .mosa-brief-heading h3{font-size:25px}.mosa-five .mosa-brief-heading .mosa-segment button{font-size:13px;padding:9px 12px}.mosa-five .mosa-brief-services{display:flex;align-items:center;flex-wrap:wrap;gap:10px 18px;border:0;padding:0;margin:0 0 25px}.mosa-five .mosa-brief-services legend{font-size:14px;font-weight:550;margin-bottom:13px}.mosa-five .mosa-brief-services label{display:flex;align-items:center;gap:8px;min-height:38px;font-size:13px}.mosa-five .mosa-brief-services input{width:16px!important;height:16px!important;min-height:0!important;margin:0;padding:0;accent-color:var(--mosa-ink);flex-shrink:0}.mosa-five .mosa-brief-services>.mosa-error{width:100%}
.mosa-five .mosa-contact form>label,.mosa-five .mosa-form-row>label{display:flex;flex-direction:column;gap:9px;min-width:0;margin-bottom:22px;font-size:14px;line-height:1.5;font-weight:500}.mosa-five .mosa-form-row{display:grid;grid-template-columns:1fr 1fr;gap:16px}.mosa-five .mosa-contact input,.mosa-five .mosa-contact textarea,.mosa-five .mosa-contact select{width:100%;min-height:48px;padding:12px;border:1px solid var(--mosa-line);border-radius:0;background:#fcfaf7;font-size:16px;line-height:1.5}.mosa-five .mosa-contact textarea{resize:vertical;min-height:135px}.mosa-five .mosa-contact textarea::placeholder{color:#76685b;opacity:1}.mosa-five .mosa-optional{display:inline;font-size:12px;font-weight:400;color:var(--mosa-body);margin-top:-6px}.mosa-five .mosa-contact .mosa-checkbox{flex-direction:row;align-items:center;font-weight:400}.mosa-five .mosa-contact form>.mosa-button{font-size:15px;min-height:50px;margin-top:15px}.mosa-five .mosa-draft{background:#e9e0d6;margin-top:25px;padding:22px}.mosa-five .mosa-draft>p:first-child{font-size:18px;font-weight:550;margin-bottom:8px} /* taste-skill-ignore: these borders are native project form inputs and selects. */
.mosa-five .mosa-footer{display:grid;grid-template-columns:1fr 1fr auto;align-items:center;gap:30px;background:var(--mosa-ink);color:var(--mosa-light);padding:50px 4.57% 28px}.mosa-five .mosa-footer .mosa-wordmark{font-size:36px}.mosa-five .mosa-footer>p{font-size:15px;color:#e4dbd2}.mosa-five .mosa-footer>span{grid-column:1/-1;display:flex;justify-content:space-between;gap:25px;padding-top:18px;font-size:13px;color:#ccbeb1}.mosa-five .mosa-footer .mosa-text-link{font-size:14px}.mosa-five .mosa-footer :focus-visible{outline-color:#e3c9ae}
@keyframes mosa5-room-settle{from{transform:scale(1.015)}to{transform:scale(1)}}
@media(hover:hover) and (prefers-reduced-motion:no-preference){.mosa-five .mosa-collection-link:hover>img{transform:scale(1.025)}}
@media(min-width:1720px){.mosa-five .mosa-section{padding-inline:78px}.mosa-five .mosa-planner-section{padding-inline:max(78px,calc((100% - 1500px)/2))}}
@media(min-width:810px) and (max-width:1199px){.mosa-five .mosa-header{left:4.57%;gap:2cqw}.mosa-five .mosa-header nav{gap:2.2cqw;font-size:13px}.mosa-five .mosa-hero-copy>p{max-width:32ch}.mosa-five .mosa-hero-copy .mosa-button{padding:10px 18px}.mosa-five .mosa-section{padding:75px 4.57%}.mosa-five .mosa-section-heading{gap:6%}.mosa-five .mosa-section-heading>p{font-size:16px;max-width:37ch}.mosa-five .mosa-room-toolbar{flex-wrap:wrap;gap:20px}.mosa-five .mosa-room-toolbar .mosa-dimension-pair{flex:1;max-width:none}.mosa-five .mosa-room-toolbar>.mosa-text-link{margin-left:auto}.mosa-five .mosa-service-section{padding-top:0}.mosa-five .mosa-service-menu>button{font-size:31px}.mosa-five .mosa-service-feature>img{height:360px}.mosa-five .mosa-service-description{width:96%;padding:24px;margin-left:-18px}.mosa-five .mosa-service-description p{font-size:15px}.mosa-five .mosa-planner-body{grid-template-columns:250px minmax(0,1fr)}.mosa-five .mosa-planner-controls{padding:24px 18px}.mosa-five .mosa-planner-bottom{align-items:flex-start;gap:18px;padding:23px}.mosa-five .mosa-planner-bottom>div{flex-direction:column;align-items:flex-end;gap:8px}.mosa-five .mosa-planner-bottom>p{max-width:20ch}.mosa-five .mosa-stage-copy{padding:32px 25px}.mosa-five .mosa-stage-copy h3{font-size:28px}.mosa-five .mosa-stage-copy p{font-size:15px}.mosa-five .mosa-stage-copy .mosa-button{font-size:13px;padding:11px 16px;gap:14px}.mosa-five .mosa-stage-menu button{font-size:13px;padding:10px}.mosa-five .mosa-stage-summary{padding:27px}.mosa-five .mosa-project-brief{gap:5%;grid-template-columns:1fr 1.1fr}.mosa-five .mosa-project-brief form{padding:23px}.mosa-five .mosa-brief-heading{flex-direction:column;align-items:flex-start;gap:17px}.mosa-five .mosa-form-row{grid-template-columns:1fr;gap:0}}
@media(max-width:809px){
.mosa-five .mosa-hero{display:flex;flex-direction:column;aspect-ratio:auto;background:var(--mosa-paper)}.mosa-five .mosa-header{position:relative;inset:auto;display:block;padding:19px 24px 0}.mosa-five .mosa-wordmark{font-size:30px}.mosa-five .mosa-header nav{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:2px 13px;width:100%;margin:15px 0 0;font-size:12px}.mosa-five .mosa-header nav a{min-height:42px}
.mosa-five .mosa-hero-copy{position:relative;inset:auto;width:100%;padding:30px 24px 32px}.mosa-five .mosa-hero-copy h1{font-size:clamp(35px,9.4vw,53px);line-height:1.05;white-space:normal;letter-spacing:-.04em}.mosa-five .mosa-hero-copy>p{font-size:17px;line-height:1.5;margin-top:16px;max-width:42ch}.mosa-five .mosa-hero-copy .mosa-actions{margin-top:24px}.mosa-five .mosa-hero-copy .mosa-button{width:auto;min-width:210px;min-height:50px;height:auto;padding:12px 21px;font-size:16px;gap:25px}.mosa-five .mosa-hero-scene{position:relative;inset:auto;order:3;width:100%;aspect-ratio:1.36;min-height:0}.mosa-five .mosa-hero-scene>img{object-fit:cover;object-position:63% center;animation:none}.mosa-five .mosa-hero-scene:after{display:none}
.mosa-five .mosa-collections{padding:34px 24px 26px}.mosa-five .mosa-collections h2{font-size:clamp(29px,7.6vw,39px);line-height:1.12;margin-bottom:23px;max-width:20ch}.mosa-five .mosa-collections-grid{grid-template-columns:1fr;gap:25px}.mosa-five .mosa-collection-kitchen{aspect-ratio:1.8}.mosa-five .mosa-collection-dressing{aspect-ratio:1.7}.mosa-five .mosa-collection-kitchen>img{object-position:58% center}.mosa-five .mosa-collection-label{left:18px;top:16px;gap:9px}.mosa-five .mosa-collection-label strong{font-size:23px}.mosa-five .mosa-collection-label>svg{width:23px}.mosa-five .mosa-collection-audiences{gap:12px;margin-top:14px}.mosa-five .mosa-collection-audiences .mosa-button{flex:1;min-width:0;width:auto;min-height:46px;height:auto;font-size:15px;padding:11px 15px;gap:18px}
.mosa-five .mosa-section{padding:64px 24px}.mosa-five h2{font-size:clamp(31px,8.2vw,44px);line-height:1.12}.mosa-five h3{font-size:27px}.mosa-five .mosa-section-heading{display:block;margin-bottom:32px}.mosa-five .mosa-section-heading>p{font-size:16px;line-height:1.6;max-width:45ch;margin-top:22px}.mosa-five .mosa-room-intro .mosa-section-heading>div:first-child{max-width:100%}.mosa-five .mosa-room-intro .mosa-section-heading p{font-size:16px;margin-top:22px}.mosa-five .mosa-room-actions{margin-top:24px;gap:8px}.mosa-five .mosa-room-actions>.mosa-button{width:100%}.mosa-five .mosa-room-view{height:315px}.mosa-five .mosa-room-toolbar{display:grid;grid-template-columns:1fr;gap:21px;padding:23px 18px}.mosa-five .mosa-room-toolbar .mosa-dimension-pair{width:100%;max-width:none}.mosa-five .mosa-room-toolbar .mosa-segment{justify-self:start}.mosa-five .mosa-room-toolbar .mosa-text-link{font-size:14px}
.mosa-five .mosa-service-section{padding-top:10px}.mosa-five .mosa-service-index{display:flex;flex-direction:column;gap:25px;align-items:stretch}.mosa-five .mosa-service-menu{gap:2px}.mosa-five .mosa-service-menu>button{font-size:33px;min-height:52px;padding:9px 0}.mosa-five .mosa-service-feature>img{height:320px}.mosa-five .mosa-service-description{width:94%;padding:25px 22px;margin:-45px 0 0}.mosa-five .mosa-service-description h3{font-size:27px}.mosa-five .mosa-service-description p{font-size:16px}.mosa-five .mosa-image-note{margin-top:25px;font-size:13px}
.mosa-five .mosa-planner-section{padding:60px 18px 40px}.mosa-five .mosa-planner-section>.mosa-section-heading{padding-inline:6px}.mosa-five .mosa-planner-top{padding:18px 16px;gap:12px}.mosa-five .mosa-planner-top strong{font-size:15px}.mosa-five .mosa-planner-top span{font-size:13px}.mosa-five .mosa-segment{padding:3px;gap:1px}.mosa-five .mosa-segment button{min-height:42px;padding:8px 11px;font-size:13px}.mosa-five .mosa-planner-body{display:flex;flex-direction:column}.mosa-five .mosa-planner-controls{order:2;display:grid;grid-template-columns:1fr 1fr;gap:24px 18px;padding:25px 18px}.mosa-five .mosa-planner-controls fieldset{margin:0}.mosa-five .mosa-planner-controls fieldset:first-child,.mosa-five .mosa-planner-controls fieldset:last-child{grid-column:1/-1}.mosa-five .mosa-planner-display{order:1;min-height:410px}.mosa-five .mosa-three{height:410px;min-height:410px}.mosa-five .mosa-plan-svg{min-height:350px}.mosa-five .mosa-room-view>.mosa-plan-svg,.mosa-five .mosa-stage-visual>.mosa-plan-svg{min-height:0}.mosa-five .mosa-finish-choices{gap:13px}.mosa-five .mosa-finish-choices button{font-size:12px}.mosa-five .mosa-finish-choices button>span{width:34px;height:34px}.mosa-five .mosa-choice-row{gap:6px}.mosa-five .mosa-choice-row button{font-size:12px;padding:8px 10px}.mosa-five .mosa-camera-tools{bottom:65px}.mosa-five .mosa-camera-tools button{min-width:38px;padding:8px 9px}.mosa-five .mosa-view-help{font-size:12px;bottom:18px;line-height:1.5}.mosa-five .mosa-planner-bottom{flex-direction:column;align-items:flex-start;gap:17px;padding:22px 18px}.mosa-five .mosa-planner-bottom>div{width:100%;flex-direction:column;align-items:flex-start;gap:12px}.mosa-five .mosa-planner-bottom .mosa-button{width:100%;min-height:48px}.mosa-five .mosa-model-note,.mosa-five .mosa-status{font-size:13px}
.mosa-five .mosa-project-process{padding-top:65px;padding-bottom:65px}.mosa-five .mosa-stage-menu{display:grid;grid-template-columns:1fr 1fr;gap:5px;padding:8px}.mosa-five .mosa-stage-menu button{font-size:13px;min-height:46px;padding:10px 8px}.mosa-five .mosa-stage-content{display:flex;flex-direction:column;min-height:0}.mosa-five .mosa-stage-copy{padding:30px 23px;min-height:305px}.mosa-five .mosa-stage-copy h3{font-size:28px}.mosa-five .mosa-stage-copy p{font-size:16px;margin:22px 0 27px}.mosa-five .mosa-stage-copy .mosa-button{font-size:13px;min-height:46px;gap:18px}.mosa-five .mosa-stage-visual{height:320px;min-height:300px}.mosa-five .mosa-stage-visual>img{height:320px;min-height:320px}.mosa-five .mosa-stage-summary{padding:25px}.mosa-five .mosa-stage-summary h3{font-size:25px}.mosa-five .mosa-stage-summary dl{gap:15px}.mosa-five .mosa-stage-summary dd{font-size:15px}.mosa-five .mosa-stage-summary>p{margin-top:24px}.mosa-five .mosa-finish-ribbon{grid-template-columns:1fr}.mosa-five .mosa-finish-ribbon>button{height:78px;padding:16px 24px}.mosa-five .mosa-finish-ribbon strong{font-size:16px}
.mosa-five .mosa-project-brief{display:flex;flex-direction:column;gap:36px;padding:64px 24px}.mosa-five .mosa-contact-copy>p{font-size:16px;margin-top:22px}.mosa-five .mosa-message-preview{margin-top:26px}.mosa-five .mosa-message-preview>div{padding:17px 19px}.mosa-five .mosa-message-preview>p{padding:22px 19px;min-height:0}.mosa-five .mosa-project-brief form{width:100%;padding:25px 19px}.mosa-five .mosa-brief-heading{flex-direction:column;align-items:flex-start;gap:17px;margin-bottom:25px}.mosa-five .mosa-brief-heading h3{font-size:27px}.mosa-five .mosa-form-row{grid-template-columns:1fr;gap:0}.mosa-five .mosa-brief-services{gap:10px 16px}.mosa-five .mosa-contact form>.mosa-button{width:100%;font-size:14px;padding:12px 14px;gap:12px}.mosa-five .mosa-email{font-size:19px}.mosa-five .mosa-footer{display:flex;flex-direction:column;align-items:flex-start;gap:22px;padding:40px 24px 26px}.mosa-five .mosa-footer .mosa-wordmark{font-size:32px}.mosa-five .mosa-footer>p{font-size:14px}.mosa-five .mosa-footer>span{flex-direction:column;gap:10px;font-size:12px;padding-top:8px}
}
@media(prefers-reduced-motion:reduce){.mosa-five *,.mosa-five *:before,.mosa-five *:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}.mosa-five .mosa-collection-link:hover>img{transform:none}}

`;
