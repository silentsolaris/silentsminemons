{
		onBasePower(basePower, attacker, defender, move) {
			if (attacker.maxhp = attacker.hp) {
				this.debug('Heroism Normal');
				return this.chainModify(1);

			}
			else {
				this.debug('Heroism Boost');
				return chainmodify(1.2 + ( attacker.hp / attacker.maxhp))
			}
		},
			flags: {},
			name: "Heroism",
			rating: 5,
}