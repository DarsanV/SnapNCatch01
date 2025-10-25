import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Minus, MessageSquare, Twitter, Facebook, Instagram } from "lucide-react";
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const SentimentTracker = () => {
  const sentimentData = [
    { date: "Mon", positive: 65, neutral: 25, negative: 10 },
    { date: "Tue", positive: 70, neutral: 20, negative: 10 },
    { date: "Wed", positive: 68, neutral: 22, negative: 10 },
    { date: "Thu", positive: 75, neutral: 18, negative: 7 },
    { date: "Fri", positive: 72, neutral: 20, negative: 8 },
    { date: "Sat", positive: 78, neutral: 17, negative: 5 },
    { date: "Sun", positive: 80, neutral: 15, negative: 5 },
  ];

  const platformData = [
    { name: "Twitter", value: 45, color: "hsl(var(--chart-1))" },
    { name: "Facebook", value: 30, color: "hsl(var(--chart-2))" },
    { name: "Instagram", value: 25, color: "hsl(var(--chart-3))" },
  ];

  const recentMentions = [
    {
      platform: "Twitter",
      icon: Twitter,
      content: "Just tried the new product launch from @brand - absolutely love it! 🎉",
      sentiment: "positive",
      engagement: 234,
      time: "5 min ago",
    },
    {
      platform: "Instagram",
      icon: Instagram,
      content: "Great customer service experience! Quick response and very helpful team.",
      sentiment: "positive",
      engagement: 156,
      time: "15 min ago",
    },
    {
      platform: "Facebook",
      icon: Facebook,
      content: "The quality could be better for the price point.",
      sentiment: "negative",
      engagement: 89,
      time: "32 min ago",
    },
    {
      platform: "Twitter",
      icon: Twitter,
      content: "Neutral experience overall. Product works as expected, nothing special.",
      sentiment: "neutral",
      engagement: 45,
      time: "1 hour ago",
    },
  ];

  const getSentimentIcon = (trend) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="w-4 h-4 text-green-600" />;
      case "down":
        return <TrendingDown className="w-4 h-4 text-red-600" />;
      default:
        return <Minus className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getSentimentBadge = (sentiment) => {
    switch (sentiment) {
      case "positive":
        return <Badge className="bg-green-50 text-green-700 border-green-200">Positive</Badge>;
      case "negative":
        return <Badge className="bg-red-50 text-red-700 border-red-200">Negative</Badge>;
      default:
        return <Badge className="bg-gray-50 text-gray-700 border-gray-200">Neutral</Badge>;
    }
  };

  return (
    <Layout>
      <div className="p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Social Media Sentiment Tracker</h1>
            <p className="text-muted-foreground">
              Real-time brand sentiment analysis across social media platforms
            </p>
          </div>

          {/* Overall Sentiment Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <MessageSquare className="w-5 h-5 text-muted-foreground" />
                  {getSentimentIcon("up")}
                </div>
                <div className="text-2xl font-bold mb-1">2,456</div>
                <div className="text-sm text-muted-foreground">Total Mentions (24h)</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  {getSentimentIcon("up")}
                </div>
                <div className="text-2xl font-bold mb-1 text-green-600">78%</div>
                <div className="text-sm text-muted-foreground">Positive Sentiment</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-3 h-3 rounded-full bg-gray-400" />
                  {getSentimentIcon("stable")}
                </div>
                <div className="text-2xl font-bold mb-1 text-gray-600">17%</div>
                <div className="text-sm text-muted-foreground">Neutral Sentiment</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  {getSentimentIcon("down")}
                </div>
                <div className="text-2xl font-bold mb-1 text-red-600">5%</div>
                <div className="text-sm text-muted-foreground">Negative Sentiment</div>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Sentiment Trend (Last 7 Days)</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={sentimentData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="positive" stroke="hsl(var(--chart-1))" strokeWidth={2} />
                    <Line type="monotone" dataKey="neutral" stroke="hsl(var(--chart-2))" strokeWidth={2} />
                    <Line type="monotone" dataKey="negative" stroke="hsl(var(--chart-3))" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Platform Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={platformData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {platformData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Recent Mentions */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Mentions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentMentions.map((mention, i) => {
                  const Icon = mention.icon;
                  return (
                    <div
                      key={i}
                      className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-5 h-5 text-white" />
                        </div>

                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-medium text-sm">{mention.platform}</span>
                            {getSentimentBadge(mention.sentiment)}
                            <span className="text-xs text-muted-foreground ml-auto">{mention.time}</span>
                          </div>

                          <p className="text-sm text-muted-foreground mb-2">{mention.content}</p>

                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span>{mention.engagement} engagements</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Trending Topics */}
          <Card>
            <CardHeader>
              <CardTitle>Trending Keywords & Hashtags</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                {[
                  { text: "#ProductLaunch", sentiment: "positive", count: 234 },
                  { text: "Customer Service", sentiment: "positive", count: 189 },
                  { text: "#Innovation", sentiment: "positive", count: 156 },
                  { text: "Quality", sentiment: "neutral", count: 145 },
                  { text: "#TechTrends", sentiment: "positive", count: 123 },
                  { text: "Price Point", sentiment: "neutral", count: 98 },
                  { text: "#Marketing", sentiment: "positive", count: 87 },
                  { text: "User Experience", sentiment: "positive", count: 76 },
                ].map((keyword, i) => (
                  <div
                    key={i}
                    className="px-4 py-2 rounded-full bg-primary/5 border border-primary/20 hover:bg-primary/10 transition-colors"
                  >
                    <span className="font-medium text-sm">{keyword.text}</span>
                    <span className="text-xs text-muted-foreground ml-2">({keyword.count})</span>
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

export default SentimentTracker;
