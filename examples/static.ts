import WarPaint from "../src/classes/warpaint";

try {
    const paint = { id: 407 };
    
    if (WarPaint.eval(paint)) {
        const { id, name } = WarPaint.find(paint);

        console.log(id, name); // 407, Health and Hell Green
    }
} catch (error) {
    console.error("Error processing War Paint", error.message);
}
