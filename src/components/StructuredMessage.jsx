export default function StructuredMessage({ data }) {
    if (!data) return null;

    return (
        <div className="space-y-4">
            {/* 标题 */}
            {data.title && (
                <h2 className="text-lg font-bold">{data.title}</h2>
            )}

            {/* sections */}
            {data.sections?.map((sec, i) => (
                <div key={i} className="bg-white rounded-xl p-3 shadow-sm">
                    {sec.title && (
                        <h3 className="font-semibold mb-2">{sec.title}</h3>
                    )}

                    {sec.type === "list" && (
                        <ul className="list-disc pl-5 space-y-1">
                            {sec.items?.map((item, j) => (
                                <li key={j}>{item}</li>
                            ))}
                        </ul>
                    )}

                    {sec.type === "paragraph" && (
                        <p>{sec.items?.join(" ")}</p>
                    )}
                </div>
            ))}

            {/* tips */}
            {data.tips?.length > 0 && (
                <div className="bg-yellow-50 p-3 rounded border-l-4 border-yellow-400">
                    <h4 className="font-semibold mb-1">Tips</h4>
                    <ul className="list-disc pl-5">
                        {data.tips.map((t, i) => (
                            <li key={i}>{t}</li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}