const calculator = {
	a: null,
	b: null,
	op: null,
	prev: null,

	operate: function () {
		switch (this.op) {
			case "+":
				return this.add();
			case "-":
				return this.substract();
			case "*":
				return this.multiply();
			case "/":
				return this.divide();
		}
	},

	updateWidget: function () {
		prevRes.textContent = this.prev != null ? this.prev : "";
		aWidget.textContent = this.a != null ? this.a : "";
		bWidget.textContent = this.b != null ? this.b : "";
		opWidget.textContent = this.op != null ? this.op : "";
	},

	result: function (res) {
		this.a = null;
		this.b = null;
		this.op = null;
		this.prev = res;
		this.updateWidget();
	},

	clear: function () {
		this.a = null;
		this.b = null;
		this.op = null;
		this.prev = null;
		this.updateWidget();
	},

	decOrFloat: function (num) {
		return num == Math.floor(num) ? Math.floor(num) : num;
	},

	add: function () {
		const truncated = (+this.a + +this.b).toFixed(2);
		return this.decOrFloat(truncated);
	},
	substract: function () {
		const truncated = (+this.a - +this.b).toFixed(2);
		return this.decOrFloat(truncated);
	},
	multiply: function () {
		const truncated = (+this.a * +this.b).toFixed(2);
		return this.decOrFloat(truncated);
	},
	divide: function () {
		if (+this.b === 0) return NaN;
		const truncated = (+this.a / +this.b).toFixed(2);
		return this.decOrFloat(truncated);
	},
};

const prevRes = document.querySelector(".prev__res");
const aWidget = document.querySelector("#a");
const opWidget = document.querySelector("#op");
const bWidget = document.querySelector("#b");
const eqWidget = document.querySelector("#equal");
const clearWidget = document.querySelector("#clear");
const backWidget = document.querySelector("#back");
const calcControl = document.querySelector(".calculator__control");

function countDotsInStr(str) {
	return str.split(".").length - 1;
}

function backCatcher() {
	if (calculator.b) {
		const bSliced = calculator.b.slice(0, -1);
		calculator.b = bSliced != "" ? bsliced : null;
	} else if (calculator.op) {
		calculator.op = null;
	} else if (calculator.a) {
		const aSliced = calculator.a.slice(0, -1);
		calculator.a = aSliced != "" ? aSliced : null;
	}
	calculator.updateWidget();
}

function equalCatcher() {
	let res = null;
	if (!calculator.a || !calculator.b) return;
	res = calculator.operate();
	calculator.result(res);
}

function updateAB(value) {
	if (calculator.op) {
		if (!calculator.b) {
			calculator.b = value;
		} else {
			calculator.b += value;
		}
	} else {
		if (!calculator.a) {
			calculator.a = value;
		} else {
			calculator.a += value;
		}
	}
}

function updateOp(value) {
	if (!calculator.a) return;
	if (calculator.b) {
		calculator.a = calculator.operate();
		calculator.b = null;
	}
	calculator.op = value;
}

function updateDot() {
	if (calculator.a && !calculator.op && countDotsInStr(calculator.a) == 0) {
		calculator.a += ".";
	} else if (calculator.b && countDotsInStr(calculator.b) == 0) {
		calculator.b += ".";
	}
}

calcControl.addEventListener("click", (event) => {
	const target = event.target;
	const classes = target.classList;
	if (classes[0] != "button" || target.id != "") return;

	if (classes[1] == "fig") {
		updateAB(target.textContent);
	} else if (classes[1] == "op") {
		updateOp(target.textContent);
	} else if (classes[1] == "dot") {
		updateDot();
	}
	calculator.updateWidget();
});

eqWidget.addEventListener("click", () => {
	equalCatcher();
});

clearWidget.addEventListener("click", () => {
	calculator.clear();
});

backWidget.addEventListener("click", backCatcher);

document.addEventListener("keypress", (event) => {
	const validInput = [
		"1",
		"2",
		"3",
		"4",
		"5",
		"6",
		"7",
		"8",
		"9",
		"0",
		"*",
		"-",
		"+",
		"/",
		"=",
	];
	if (event.code.slice(0, -1) == "Digit" && event.key != "*") {
		updateAB(event.key);
	} else if (validInput.includes(event.key) && event.key != "=") {
		updateOp(event.key);
	} else if (event.key == "=") {
		equalCatcher();
		return;
	} else if (event.key == ".") {
		updateDot();
	}
	calculator.updateWidget();
});

document.addEventListener("keydown", (event) => {
	if (event.key == "Backspace") {
		if (event.ctrlKey) {
			calculator.clear();
		} else {
			backCatcher();
		}
	}
});
