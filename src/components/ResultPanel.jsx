import { useStore } from "../store/useStore";

export default function ResultPanel() {
    const { result } = useStore();

    return (
        <div className="h-full bg-gray-50 border-l p-4 overflow-y-auto">
            
            <h2 className="font-bold text-lg mb-4">Kết quả</h2>

            {!result && (
                <div className="text-gray-400 text-sm">
                    Hãy hỏi AI để nhận kết quả...
                </div>
            )}

            {/* Meal Plan */}
            {result?.mealPlan?.length > 0 && (
                <div className="mb-6">
                    <h3 className="font-semibold mb-3">🍽 Thực đơn</h3>

                    <div className="space-y-2">
                        {result.mealPlan.map((item, i) => (
                            <div
                                key={i}
                                className="bg-white p-3 rounded-xl shadow-sm border hover:shadow-md transition"
                            >
                                <p className="font-medium text-gray-700">
                                    {item.time}
                                </p>
                                <p className="text-sm text-gray-600">
                                    {item.food}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Shopping List */}
            {result?.shoppingList?.length > 0 && (
                <div>
                    <h3 className="font-semibold mb-3">Danh sách mua</h3>

                    <div className="space-y-2">
                        {result.shoppingList.map((item, i) => (
                            <div
                                key={i}
                                className="bg-white p-2 rounded-lg border text-sm hover:bg-gray-100 transition"
                            >
                                {item}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}