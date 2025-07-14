import WarPaint from "../src/classes/warpaint";

try {
    const paint = new WarPaint({ name: "Health and Hell" });
    if (paint.eval()) {
        const { id, name } = paint.find();

        console.log(id, name); // 406, Health and Hell
    }
} catch (error) {
    console.error("Error processing paint", error.message);
}
