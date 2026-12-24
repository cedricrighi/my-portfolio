// Portage TypeScript de CarMotion.swift (Desktop Polo) :
// deux reprises, croisière, freinage, demi-tour, et caisse qui suit la charge.

// Allure de balade : la vitesse suit la taille de la voiture (environ 55 px/s sur
// ordinateur, 44 sur téléphone), contre 120 px/s dans l'app de bureau.
const CAR_WIDTHS_PER_SECOND = 0.42;
const TURNAROUND_PAUSE = 0.4;

export interface CarState {
	x: number;
	pitch: number;
	brake: number;
	facingRight: boolean;
	travelled: number;
}

export interface CarMotion {
	at: (time: number) => CarState;
}

const clamp = (value: number, min: number, max: number) =>
	Math.min(max, Math.max(min, value));

export function createCarMotion(
	trackWidth: number,
	carWidth: number,
): CarMotion | null {
	const distance = trackWidth - carWidth;
	if (distance <= 0) return null;

	const travel = distance / (carWidth * CAR_WIDTHS_PER_SECOND);
	const launch = Math.min(1.35, travel * 0.6);
	const brakeDuration = Math.min(1, travel * 0.5);
	const moving = travel + (launch + brakeDuration) / 2;
	const half = moving + TURNAROUND_PAUSE;
	const run = moving - brakeDuration;

	const first = Math.min(1.55, run * 0.3);
	const second = Math.min(3.55, run * 0.57);
	const third = Math.min(5.65, run * 0.82);
	const knots: [number, number][] = [
		[0, 0],
		[first, 0.7],
		[first + Math.min(0.46, run * 0.08), 0.57],
		[second, 1.04],
		[second + Math.min(0.49, run * 0.08), 0.89],
		[third, 1.24],
	];
	const remaining = run - third;
	if (remaining > 2.4) {
		const count = Math.max(1, Math.round(remaining / 4.8));
		const span = remaining / count;
		for (let n = 0; n < count; n++) {
			const start = third + span * n;
			knots.push([start + span * 0.45, n % 2 === 0 ? 0.86 : 0.9]);
			knots.push([start + span * 0.45 + Math.min(1.12, span * 0.35), 1.27]);
			if (n + 1 < count) knots.push([start + span, 1.16]);
		}
	}
	knots.push([run, remaining > 2.4 ? 1.09 : 1.04], [moving, 0]);

	const areas = [0];
	for (let i = 1; i < knots.length; i++) {
		const [ta, va] = knots[i - 1];
		const [tb, vb] = knots[i];
		areas.push(areas[i - 1] + ((tb - ta) * (va + vb)) / 2);
	}
	const scale = distance / areas[areas.length - 1];

	const steps = Math.ceil(half * 120);
	const dt = half / steps;
	const positions = new Float64Array(steps + 1);
	const pitches = new Float64Array(steps + 1);
	const omega = 2 * Math.PI * 2.4;
	let angle = 0;
	let velocity = 0;
	let segment = 0;

	for (let i = 0; i <= steps; i++) {
		const t = i * dt;
		let position = distance;
		let acceleration = 0;
		if (t < moving) {
			while (t > knots[segment + 1][0]) segment++;
			const [ta, va] = knots[segment];
			const [tb, vb] = knots[segment + 1];
			const length = tb - ta;
			const elapsed = t - ta;
			const phase = (Math.PI * elapsed) / length;
			const delta = vb - va;
			position =
				scale *
				(areas[segment] +
					va * elapsed +
					(delta * (elapsed - (length * Math.sin(phase)) / Math.PI)) / 2);
			acceleration = (scale * delta * Math.PI * Math.sin(phase)) / (2 * length);
		}

		let target = 0.011 * Math.tanh(acceleration / 58);
		if (acceleration > 0) target = 0.032 * Math.tanh(acceleration / 76);
		else if (t >= run) target = Math.max(-0.0165, acceleration * 0.000084);
		velocity +=
			(omega * omega * (target - angle) - 2 * 0.65 * omega * velocity) * dt;
		angle += velocity * dt;

		positions[i] = position;
		pitches[i] = t >= moving + TURNAROUND_PAUSE / 2 ? 0 : angle;
	}

	return {
		at(time) {
			const cycle = Math.floor(time / half);
			const t = time - cycle * half;
			const outward = cycle % 2 === 0;
			const index = Math.min(steps, t / dt);
			const i = Math.min(steps - 1, Math.floor(index));
			const mix = index - i;
			const lerp = (a: Float64Array) => a[i] + (a[i + 1] - a[i]) * mix;

			const s = lerp(positions);
			const turned = t >= moving + TURNAROUND_PAUSE / 2;
			const intensity = clamp(
				Math.min((t - run) / Math.min(0.075, brakeDuration), (half - t) / 0.13),
				0,
				1,
			);
			return {
				x: outward ? s : distance - s,
				pitch: lerp(pitches),
				brake: intensity * intensity * (3 - 2 * intensity),
				facingRight: outward !== turned,
				travelled: cycle * distance + s,
			};
		},
	};
}
