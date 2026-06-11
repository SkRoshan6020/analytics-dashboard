import { BarChart,Bar,XAxis,YAxis,Tooltip,ResponsiveContainer } from "recharts";

function BarChartCard({data}) {
    return (
        <div>
            <h3>Bar chart</h3>

            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data}>
                    <XAxis dataKey="name"/>
                    <YAxis/>
                    <Tooltip/>
                    <Bar dataKey="sales" fill="#211aa9"/>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
export default BarChartCard