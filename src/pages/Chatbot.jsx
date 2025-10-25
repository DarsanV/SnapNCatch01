import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, Send, TrendingUp, Users, Mail, Target } from "lucide-react";
import { useState } from "react";

const Chatbot = () => {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hi! I'm your Marketing Insights Assistant. Ask me anything about your campaigns, metrics, or performance data.",
    },
    {
      role: "user",
      content: "What's the engagement rate for our email campaigns this month?",
    },
    {
      role: "assistant",
      content: "Your email campaigns this month have an average engagement rate of 32.4%, which is 8% higher than last month. The 'Spring Sale' campaign performed best with 45% engagement.",
    },
  ]);

  const [input, setInput] = useState("");

  const suggestedQueries = [
    "Show me top performing campaigns",
    "What's our lead conversion rate?",
    "Compare Q1 vs Q2 performance",
    "Analyze social media sentiment",
  ];

  const quickStats = [
    { label: "Avg. Open Rate", value: "32.4%", icon: Mail, change: "+8%" },
    { label: "Lead Conv. Rate", value: "18.2%", icon: Target, change: "+3%" },
    { label: "Active Users", value: "12.5K", icon: Users, change: "+12%" },
    { label: "Campaign ROI", value: "340%", icon: TrendingUp, change: "+15%" },
  ];

  const handleSend = () => {
    if (input.trim()) {
      setMessages([...messages, { role: "user", content: input }]);
      setInput("");
      
      // Simulate AI response
      setTimeout(() => {
        setMessages(prev => [...prev, {
          role: "assistant",
          content: "I'm analyzing your request. Based on the data, here's what I found..."
        }]);
      }, 1000);
    }
  };

  return (
    <Layout>
      <div className="p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Marketing Insights Chatbot</h1>
            <p className="text-muted-foreground">
              Get conversational explanations of your marketing KPIs and performance metrics
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <Card key={stat.label}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <Icon className="w-5 h-5 text-muted-foreground" />
                      <span className="text-xs text-green-600 font-medium">{stat.change}</span>
                    </div>
                    <div className="text-2xl font-bold mb-1">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Chat Interface */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bot className="w-5 h-5" />
                  Chat with AI Assistant
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="h-[500px] overflow-y-auto space-y-4 p-4 bg-muted/30 rounded-lg">
                  {messages.map((message, i) => (
                    <div
                      key={i}
                      className={`flex gap-3 ${
                        message.role === "user" ? "justify-end" : "justify-start"
                      }`}
                    >
                      {message.role === "assistant" && (
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                          <Bot className="w-5 h-5 text-white" />
                        </div>
                      )}
                      <div
                        className={`max-w-[80%] p-4 rounded-2xl ${
                          message.role === "user"
                            ? "bg-primary text-primary-foreground"
                            : "bg-card border border-border"
                        }`}
                      >
                        <p className="text-sm leading-relaxed">{message.content}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2">
                  <Input
                    placeholder="Ask about your marketing metrics..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleSend();
                      }
                    }}
                  />
                  <Button size="icon" onClick={handleSend}>
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Suggested Queries */}
            <Card>
              <CardHeader>
                <CardTitle>Suggested Queries</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {suggestedQueries.map((query, i) => (
                  <button
                    key={i}
                    onClick={() => setInput(query)}
                    className="w-full text-left p-3 rounded-lg border border-border hover:border-primary/50 hover:bg-primary/5 transition-all text-sm"
                  >
                    {query}
                  </button>
                ))}

                <div className="pt-6 mt-6 border-t border-border space-y-3">
                  <h4 className="font-semibold text-sm">Recent Insights</h4>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>• Email engagement up 8% this month</p>
                    <p>• Social sentiment trending positive</p>
                    <p>• 23 high-priority leads identified</p>
                    <p>• Content recommendations updated</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Chatbot;
