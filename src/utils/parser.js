export function parseAIResponse(text) {
    const lines = text.split("\n");

    let mealPlan = [];
    let shoppingList = [];

    let current = "";

    lines.forEach(line => {
        const l = line.toLowerCase();

        // detect section
        if (l.includes("thực đơn")) {
            current = "meal";
            return;
        }
        if (l.includes("mua") || l.includes("shopping")) {
            current = "shopping";
            return;
        }

        // meal
        if (current === "meal" && line.includes(":")) {
            const [time, food] = line.split(":");
            mealPlan.push({
                time: time.trim(),
                food: food.trim()
            });
        }

        // shopping
        if (current === "shopping" && line.startsWith("-")) {
            shoppingList.push(line.replace("-", "").trim());
        }
    });

    return {
        mealPlan,
        shoppingList
    };
}