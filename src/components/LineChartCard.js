import { LineChart,Line,XAxis,YAxis,Tooltip,ResponsiveContainer } from "recharts";

function LineChartCard({data}) {
    return (
        <div>
            <h3>Line Chart</h3>

            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Line type="monotone" dataKey="sales" stroke="#82ca9d"
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}
export default LineChartCard;