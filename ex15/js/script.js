(() => {
  const expressionDisplay = document.getElementById("expression-display");
  const resultDisplay = document.getElementById("result-display");
  const keypad = document.querySelector(".keypad");

  let expression = "";
  let justEvaluated = false;

  const BINARY_OPERATORS = new Set(["+", "−", "×", "÷"]);

  function updateDisplay(resultText) {
    expressionDisplay.textContent = expression || "0";
    if (resultText !== undefined) {
      resultDisplay.textContent = resultText;
    }
  }

  function formatNumber(value) {
    if (!Number.isFinite(value)) {
      return "Lỗi";
    }
    const rounded = Number(value.toPrecision(12));
    return String(rounded);
  }

  function tokenize(expr) {
    const tokens = [];
    let i = 0;

    while (i < expr.length) {
      const ch = expr[i];

      if (ch === " ") {
        i += 1;
        continue;
      }

      if ((ch >= "0" && ch <= "9") || ch === ".") {
        let numStr = "";
        let dotCount = 0;
        while (i < expr.length && ((expr[i] >= "0" && expr[i] <= "9") || expr[i] === ".")) {
          if (expr[i] === ".") {
            dotCount += 1;
            if (dotCount > 1) {
              throw new Error("Invalid number");
            }
          }
          numStr += expr[i];
          i += 1;
        }
        if (numStr === ".") {
          throw new Error("Invalid number");
        }
        tokens.push({ type: "number", value: parseFloat(numStr) });
        continue;
      }

      if (ch === "(" || ch === ")" || ch === "+" || ch === "−" || ch === "-" || ch === "×" || ch === "*" || ch === "÷" || ch === "/" || ch === "%") {
        let normalized = ch;
        if (ch === "-") normalized = "−";
        if (ch === "*") normalized = "×";
        if (ch === "/") normalized = "÷";
        tokens.push({ type: "op", value: normalized });
        i += 1;
        continue;
      }

      throw new Error("Invalid character");
    }

    return tokens;
  }

  function insertImplicitMultiplication(tokens) {
    const out = [];
    for (let i = 0; i < tokens.length; i += 1) {
      const prev = out[out.length - 1];
      const curr = tokens[i];
      if (prev) {
        const prevEndsValue =
          prev.type === "number" ||
          (prev.type === "op" && prev.value === ")");
        const currStartsGroup = curr.type === "op" && curr.value === "(";
        const prevClosedGroup = prev.type === "op" && prev.value === ")";
        const currIsNumber = curr.type === "number";

        if ((prevEndsValue && currStartsGroup) || (prevClosedGroup && currIsNumber)) {
          out.push({ type: "op", value: "×" });
        }
      }
      out.push(curr);
    }
    return out;
  }

  // Recursive descent parser for +, −, ×, ÷, %, unary +/−, and parentheses
  function evaluateExpression(expr) {
    const rawTokens = tokenize(expr);
    if (rawTokens.length === 0) {
      return 0;
    }

    const tokens = insertImplicitMultiplication(rawTokens);
    let pos = 0;

    function peek() {
      return tokens[pos] || null;
    }

    function consume() {
      const token = tokens[pos];
      pos += 1;
      return token;
    }

    function parseExpression() {
      let left = parseTerm();
      while (peek() && (peek().value === "+" || peek().value === "−")) {
        const op = consume().value;
        const right = parseTerm();
        left = op === "+" ? left + right : left - right;
      }
      return left;
    }

    function parseTerm() {
      let left = parseUnary();
      while (peek() && (peek().value === "×" || peek().value === "÷" || peek().value === "%")) {
        const op = consume().value;
        if (op === "%") {
          const next = peek();
          const hasRightOperand =
            next &&
            (next.type === "number" ||
              next.value === "(" ||
              next.value === "+" ||
              next.value === "−");
          if (!hasRightOperand) {
            left /= 100;
            continue;
          }
          const right = parseUnary();
          if (right === 0) {
            throw new Error("Division by zero");
          }
          left %= right;
        } else {
          const right = parseUnary();
          if (op === "×") {
            left *= right;
          } else {
            if (right === 0) {
              throw new Error("Division by zero");
            }
            left /= right;
          }
        }
      }
      return left;
    }

    function parseUnary() {
      const next = peek();
      if (next && (next.value === "+" || next.value === "−")) {
        const op = consume().value;
        const val = parseUnary();
        return op === "−" ? -val : val;
      }
      return parsePrimary();
    }

    function parsePrimary() {
      const token = peek();
      if (!token) {
        throw new Error("Unexpected end");
      }

      if (token.type === "number") {
        consume();
        return token.value;
      }

      if (token.type === "op" && token.value === "(") {
        consume();
        const value = parseExpression();
        const closing = peek();
        if (!closing || closing.value !== ")") {
          throw new Error("Mismatched parentheses");
        }
        consume();
        return value;
      }

      throw new Error("Unexpected token");
    }

    const result = parseExpression();
    if (pos < tokens.length) {
      throw new Error("Unexpected trailing tokens");
    }
    return result;
  }

  function appendValue(val) {
    if (justEvaluated) {
      if (BINARY_OPERATORS.has(val) || val === "%") {
        expression = resultDisplay.textContent === "Lỗi" ? "" : resultDisplay.textContent;
      } else {
        expression = "";
      }
      justEvaluated = false;
    }

    const lastChar = expression.slice(-1);

    if (val === ".") {
      const lastNumberSegment = expression.split(/[+\−×÷%()\s]/).pop();
      if (lastNumberSegment.includes(".")) {
        return;
      }
      if (!lastNumberSegment) {
        expression += "0.";
        updateDisplay();
        return;
      }
    }

    if (BINARY_OPERATORS.has(val) || val === "%") {
      if (!expression && val !== "−") {
        return;
      }
      if (BINARY_OPERATORS.has(lastChar)) {
        expression = expression.slice(0, -1) + val;
        updateDisplay();
        return;
      }
    }

    expression += val;
    updateDisplay();
  }

  function toggleParenthesis() {
    if (justEvaluated) {
      expression = "";
      justEvaluated = false;
    }

    let openCount = 0;
    let closeCount = 0;
    for (const ch of expression) {
      if (ch === "(") openCount += 1;
      if (ch === ")") closeCount += 1;
    }

    const lastChar = expression.slice(-1);
    const canClose =
      openCount > closeCount &&
      lastChar !== "" &&
      ((lastChar >= "0" && lastChar <= "9") || lastChar === ")" || lastChar === "%");

    expression += canClose ? ")" : "(";
    updateDisplay();
  }

  function clearAll() {
    expression = "";
    justEvaluated = false;
    updateDisplay("0");
  }

  function calculate() {
    if (!expression) {
      return;
    }
    try {
      const value = evaluateExpression(expression);
      const formatted = formatNumber(value);
      updateDisplay(formatted);
      justEvaluated = formatted !== "Lỗi";
    } catch {
      updateDisplay("Lỗi");
      justEvaluated = true;
    }
  }

  function backspace() {
    if (justEvaluated) {
      clearAll();
      return;
    }
    expression = expression.slice(0, -1);
    updateDisplay();
  }

  keypad.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;

    const { action, value } = button.dataset;
    if (action === "clear") {
      clearAll();
    } else if (action === "paren") {
      toggleParenthesis();
    } else if (action === "equals") {
      calculate();
    } else if (value !== undefined) {
      appendValue(value);
    }
  });

  document.addEventListener("keydown", (event) => {
    const { key } = event;

    if ((key >= "0" && key <= "9") || key === ".") {
      appendValue(key);
    } else if (key === "+") {
      appendValue("+");
    } else if (key === "-") {
      appendValue("−");
    } else if (key === "*") {
      appendValue("×");
    } else if (key === "/") {
      event.preventDefault();
      appendValue("÷");
    } else if (key === "%") {
      appendValue("%");
    } else if (key === "(" || key === ")") {
      if (justEvaluated) {
        expression = "";
        justEvaluated = false;
      }
      expression += key;
      updateDisplay();
    } else if (key === "Enter" || key === "=") {
      event.preventDefault();
      calculate();
    } else if (key === "Backspace") {
      backspace();
    } else if (key === "Escape" || key.toLowerCase() === "c") {
      clearAll();
    }
  });
})();
