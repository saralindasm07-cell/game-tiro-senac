const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Behaviors.EightDir,
		C3.Behaviors.Orbit,
		C3.Behaviors.Sin,
		C3.Behaviors.Bullet,
		C3.Behaviors.solid,
		C3.Plugins.Mouse,
		C3.Plugins.Text,
		C3.Behaviors.Anchor,
		C3.Plugins.System.Cnds.EveryTick,
		C3.Plugins.Sprite.Acts.SetTowardPosition,
		C3.Plugins.Mouse.Exps.X,
		C3.Plugins.Mouse.Exps.Y,
		C3.Plugins.Mouse.Cnds.OnClick,
		C3.Plugins.Sprite.Acts.Spawn,
		C3.Plugins.System.Cnds.Every,
		C3.Plugins.Sprite.Cnds.OnCollision,
		C3.Plugins.Sprite.Acts.Destroy,
		C3.Plugins.System.Acts.ResetGlobals,
		C3.Plugins.System.Acts.Wait,
		C3.Plugins.System.Acts.RestartLayout,
		C3.Plugins.System.Acts.AddVar,
		C3.Plugins.Text.Acts.SetText,
		C3.Plugins.System.Cnds.CompareVar,
		C3.Plugins.Sprite.Acts.SetVisible,
		C3.Plugins.Sprite.Acts.SetCollisions,
		C3.Plugins.System.Acts.GoToLayout
	];
};
self.C3_JsPropNameTable = [
	{Sprite: 0},
	{"8Direções": 0},
	{jogador: 0},
	{chave: 0},
	{porta: 0},
	{Órbita: 0},
	{Senóide: 0},
	{caquiInimigo: 0},
	{Projétil: 0},
	{tiroJogador: 0},
	{Sprite2: 0},
	{Sólido: 0},
	{solido: 0},
	{Mouse: 0},
	{Âncora: 0},
	{Texto: 0},
	{inimigos: 0},
	{chaveglobal: 0},
	{destravachave: 0}
];

self.InstanceType = {
	Sprite: class extends self.ISpriteInstance {},
	jogador: class extends self.ISpriteInstance {},
	chave: class extends self.ISpriteInstance {},
	porta: class extends self.ISpriteInstance {},
	caquiInimigo: class extends self.ISpriteInstance {},
	tiroJogador: class extends self.ISpriteInstance {},
	Sprite2: class extends self.ISpriteInstance {},
	solido: class extends self.ISpriteInstance {},
	Mouse: class extends self.IInstance {},
	Texto: class extends self.ITextInstance {}
}