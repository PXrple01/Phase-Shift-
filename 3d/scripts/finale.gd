extends Node2D
## Draw only during a clear. The timings use real seconds while the battle slows down.
var shutter := Node2D.new()
var camera: Rig
var place := ""
var elapsed := 0.0
var curtain := 0.0
var previous := ""
var cheering := false

func _ready() -> void:
	shutter.draw.connect(_seam)

func advance(dt: float, mode: String, scene: String, now: Variant, actor: Actor, rig: Rig, calm: bool) -> void:
	var was := visible
	var covered := curtain > 0
	var playing: bool = mode == "play" and now != null
	var left := float(now.get("clear", 0)) if playing else 0.0
	if calm:
		curtain = 0
	elif left > 0:
		curtain = 1.0 - smoothstep(0.02, 0.29, left)
	elif mode == "shop":
		if scene == "map" and previous != "map":
			curtain = 1.0
		else:
			curtain = move_toward(curtain, 0, dt * 2.6)
	else:
		curtain = 0
	previous = scene
	if playing and not calm and now.get("victory", false):
		elapsed += dt
		place = now.place
		camera = rig
		if elapsed >= 0.56 and not cheering:
			actor.do_it("cheer")
			cheering = true
	elif mode != "pause":
		elapsed = 0
		cheering = false
	if covered or curtain > 0:
		shutter.queue_redraw()
	visible = playing and elapsed > 0.48
	if was or visible:
		queue_redraw()

func _draw() -> void:
	var s := get_viewport_rect().size
	if elapsed > 0.48:
		var t := elapsed - 0.48
		var strength := smoothstep(0.0, 0.32, t) * (1.0 - smoothstep(1.13, 1.67, t))
		if strength > 0:
			_celebrate(s, t, strength)


func _seam() -> void:
	var s := get_viewport_rect().size
	if curtain > 0:
		# Two slanted edges meet along a thin gold seam.
		var edge := (1.0 - curtain) * s.y * 0.58
		for side in [-1, 1]:
			var a := Vector2(0, s.y * 0.55 + side * edge)
			var b := Vector2(s.x, s.y * 0.45 + side * edge)
			var y := s.y * (1.2 if side > 0 else -0.2)
			shutter.draw_colored_polygon(PackedVector2Array([a, b, Vector2(s.x, y), Vector2(0, y)]), Color("17132e"))
			shutter.draw_line(a, b, Color(1, 0.83, 0.52, curtain * 0.86), 2, true)

func _light(p: Vector2, radius: float, c: Color, strength: float) -> void:
	for i in range(10, 0, -1):
		draw_circle(p, radius * i / 10.0, Color(c, strength * 0.12), true, -1, true)

func _celebrate(s: Vector2, t: float, strength: float) -> void:
	var unit := s.y / 868.0
	var half := camera.half
	match place:
		"dusk":
			# Petals roll on their long axis and drift from the two banks.
			for i in 26:
				var u := t - (i % 7) * 0.084
				if u < 0:
					continue
				var side := 1.0 if i % 2 else -1.0
				var at := camera.unproject_position(Vector3(side * (half.x + 1.4 - u * 2.9), 2.1 - u * u * 1.8, half.y * (sin(i * 6.72) * 0.86)))
				at.x += 22 * unit * sin(i + u * 4)
				draw_set_transform(at, i + u * 3, Vector2(unit, unit * (0.32 + absf(cos(i + u * 4)) * 0.68)))
				draw_colored_polygon(PackedVector2Array([Vector2(-9, 0), Vector2(-4, -4), Vector2(4, -4), Vector2(8, -1), Vector2(6, 3), Vector2(1, 5)]), Color(1, 0.76, 0.86, strength))
			draw_set_transform(Vector2.ZERO)
		"frost":
			# Two folded ribbons of northern light along the far ledge.
			var last := Vector2.ZERO
			var previous_color := Color.TRANSPARENT
			var drift := s * Vector2(0.03, -0.10)
			for i in 81:
				var x := i / 80.0
				var y := 0.088 + 0.022 * sin(x * 13 + t * 2) + 0.014 * sin(x * 21 - t)
				var p := s * Vector2(x, y)
				var c := Color("58f3d9").lerp(Color("ac91ff"), 0.5 + 0.5 * sin(x * 10 + t))
				c.a = strength * (0.62 + 0.15 * sin(x * 42 - t * 2))
				if i:
					draw_polygon(PackedVector2Array([last, p, p + drift, last + drift]), PackedColorArray([previous_color, c, Color(c, 0), Color(previous_color, 0)]))
				last = p
				previous_color = c
		"moss":
			for i in 6:
				var side := 1.0 if i % 2 else -1.0
				var p := Vector3(side * (half.x + 1.85), 0.15, half.y * (-0.55 if side > 0 else -0.38))
				if i >= 2:
					p = Vector3([-8.0, 6.6, 9.0, -2.8][i - 2] * half.x / 12, 0.2, -half.y - 2.2)
				var k := sin(PI * clampf((t - i * 0.12) / 0.94, 0, 1))
				_light(camera.unproject_position(p), unit * (35 + 55 * k), Color("caffa0"), strength * k)
		"ember":
			var mouth := camera.unproject_position(Vector3(0, -1, -half.y - 2.4))
			_light(mouth, 128 * unit, Color("ff7c25"), strength)
			for i in 32:
				var u := fposmod(t * 1.6 + i * 0.41, 1.0)
				var p := mouth + Vector2(0.36 * sin(i * 81.0) * u, -u + 0.23 * u * u) * 175 * unit
				draw_circle(p, unit * (1.6 + 17 * pow(1 - u, 3)), Color(1, 0.56 + 0.39 * cos(i), 0.15, strength * (1 - u)), true, -1, true)
		"reef":
			var p := s * Vector2(0.83 - t * 0.46, 0.01 + 0.092 * t)
			for i in 30:
				var k := 1.0 - i / 30.0
				var step := s * Vector2(0.008, -0.0016)
				draw_line(p + step * i, p + step * (i + 1), Color(0.68, 0.87, 1, k * strength), 1 + unit * 5 * k, true)
			_light(p, unit * 40, Color("a393ff"), strength)
			draw_circle(p, unit * 5, Color(1, 1, 1, strength))
