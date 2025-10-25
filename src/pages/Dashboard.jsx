import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Mail, MessageSquare, Target, TrendingUp, Users, Bot } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Dashboard = () => {
  const stats = [
    { label: "Total Campaigns", value: "48", change: "+12%", icon: Mail },
    { label: "Active Leads", value: "1,234", change: "+8%", icon: Users },
    { label: "Content Views", value: "45.2K", change: "+23%", icon: Activity },
    { label: "Avg. Sentiment", value: "78%", change: "+5%", icon: TrendingUp },
  ];

  const agents = [
    {
      name: "Campaign Generator",
      status: "Active",
      lastRun: "2 min ago",
      performance: "94%",
      color: "from-purple-500 to-blue-500",
      icon: Mail,
    },
    {
      name: "Insights Chatbot",
      status: "Active",
      lastRun: "5 min ago",
      performance: "97%",
      color: "from-blue-500 to-cyan-500",
      icon: MessageSquare,
    },
    {
      name: "Lead Scorer",
      status: "Active",
      lastRun: "1 min ago",
      performance: "91%",
      color: "from-purple-500 to-pink-500",
      icon: Target,
    },
    {
      name: "Content Recommender",
      status: "Active",
      lastRun: "3 min ago",
      performance: "89%",
      color: "from-orange-500 to-red-500",
      icon: Bot,
    },
    {
      name: "Sentiment Tracker",
      status: "Active",
      lastRun: "Just now",
      performance: "96%",
      color: "from-green-500 to-emerald-500",
      icon: TrendingUp,
    },
  ];

  return (
    <Layout>
      <div className="p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">CLIDS Central Dashboard</h1>
            <p className="text-muted-foreground">Multi-agent orchestration and performance monitoring</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <Card key={stat.label}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {stat.label}
                    </CardTitle>
                    <Icon className="w-4 h-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <p className="text-xs text-green-600 font-medium">{stat.change} from last month</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Agent Status Grid */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Agent Status</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {agents.map((agent) => {
                const Icon = agent.icon;
                return (
                  <Card key={agent.name} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${agent.color} flex items-center justify-center`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                          {agent.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <h3 className="font-semibold text-lg">{agent.name}</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Last Run:</span>
                          <span className="font-medium">{agent.lastRun}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Performance:</span>
                          <span className="font-medium text-green-600">{agent.performance}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Agent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { agent: "Campaign Generator", action: "Created 5 new email campaigns for Q1 launch", time: "2 min ago" },
                  { agent: "Lead Scorer", action: "Identified 23 high-priority leads (score >80)", time: "5 min ago" },
                  { agent: "Sentiment Tracker", action: "Detected positive sentiment spike (+15%) on Twitter", time: "8 min ago" },
                  { agent: "Content Recommender", action: "Suggested 12 blog posts for targeted segments", time: "12 min ago" },
                ].map((activity, i) => (
                  <div key={i} className="flex items-start gap-4 pb-4 border-b last:border-0">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{activity.agent}</p>
                      <p className="text-sm text-muted-foreground">{activity.action}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{activity.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
