const plot = document.querySelector('#plot');
const axes = document.querySelector('#axes');
const walk = document.querySelector('#walk');
const summary = document.querySelector('#walk-summary');
const stepInput = document.querySelector('#steps');
const maxSteps = Number(stepInput.max);
const arrow = { 'marker-end': 'url(#arrow)' };

let stepCount = stepInput.valueAsNumber;
let positions = sampleWalk();

function sampleWalk() {
    const values = [0];
    for (let t = 1; t <= maxSteps; t++) {
        values.push(values[t - 1] + (Math.random() < 0.5 ? -1 : 1));
    }
    return values;
}

function svg(tag, attributes, text = '') {
    const element = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
    if (text) element.textContent = text;
    return element;
}

function line(x1, y1, x2, y2, attributes) {
    return svg('line', { x1, y1, x2, y2, ...attributes });
}

function tickLabel(x, y, value, anchor = 'middle') {
    return svg('text', { class: 'axis-tick', x, y, 'text-anchor': anchor }, String(value));
}

function draw() {
    const width = plot.clientWidth;
    const height = plot.clientHeight;
    if (!width || !height) return;
    plot.setAttribute('viewBox', `0 0 ${width} ${height}`);

    const values = positions.slice(0, stepCount + 1);
    const min = Math.min(-1, ...values);
    const max = Math.max(1, ...values);
    const tickSize = Math.max(1, Math.ceil((max - min) / 7));
    const lower = Math.floor(min / tickSize) * tickSize;
    const upper = Math.ceil(max / tickSize) * tickSize;

    const left = 40;
    const top = 21;
    const bottom = height - 36;
    const spacing = (width - left - 34) / stepCount;
    const x = time => left + time * spacing;
    const y = position => top + (upper - position) * (bottom - top) / (upper - lower);
    const zero = y(0);

    axes.replaceChildren(
        line(left, bottom + 7, left, top - 7),
        line(left, zero, width - 9, zero),
        svg('text', { class: 'axis-name', x: 17, y: 42, 'text-anchor': 'middle' }, 'S'),
        line(17, 25, 17, 8, arrow),
        svg('text', { class: 'axis-name', x: width - 33, y: zero + 24 }, 't'),
        line(width - 23, zero + 18, width - 6, zero + 18, arrow)
    );

    for (let position = lower; position <= upper; position += tickSize) {
        axes.append(line(left - 3, y(position), left + 3, y(position)), tickLabel(left - 7, y(position) + 4, position, 'end'));
    }

    const timeInterval = [1, 2, 5, 10, 20, 50].find(interval => interval * spacing >= 25) ?? stepCount;
    const labelY = height - 12;
    axes.append(tickLabel(x(0), labelY, 0));
    for (let time = timeInterval; time < stepCount && x(stepCount) - x(time) >= 23; time += timeInterval) {
        axes.append(line(x(time), zero - 3, x(time), zero + 3), tickLabel(x(time), labelY, time));
    }
    axes.append(tickLabel(x(stepCount), labelY, stepCount));

    const radius = Math.max(1.05, Math.min(4.4, spacing * 0.2));
    walk.replaceChildren(
        svg('polyline', { points: values.map((value, time) => `${x(time)},${y(value)}`).join(' ') }),
        ...values.map((value, time) => svg('circle', { cx: x(time), cy: y(value), r: radius }))
    );
    summary.textContent = `The walk starts at zero and ends at ${values.at(-1)} after ${stepCount} ${stepCount === 1 ? 'step' : 'steps'}.`;
}

stepInput.addEventListener('input', () => {
    if (!stepInput.validity.valid) return;
    stepCount = stepInput.valueAsNumber;
    draw();
});

stepInput.addEventListener('change', () => {
    if (!stepInput.validity.valid) stepInput.value = String(stepCount);
});

document.querySelector('.controls').addEventListener('submit', event => {
    event.preventDefault();
    positions = sampleWalk();
    draw();
});

new ResizeObserver(draw).observe(plot);
draw();
