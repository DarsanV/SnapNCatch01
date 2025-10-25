import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bot, Eye, ThumbsUp, TrendingUp, ExternalLink } from "lucide-react";

const ContentRecommender = () => {
  const recommendations = [
    {
      title: "The Ultimate Guide to AI-Powered Marketing Automation",
      type: "Blog Post",
      audience: "Enterprise Decision Makers",
      matchScore: 94,
      predictedEngagement: "High",
      topics: ["AI", "Marketing", "Automation"],
      metrics: { views: "12.5K", engagement: "45%", shares: 234 },
    },
    {
      title: "5 Ways to Boost Email Campaign Performance",
      type: "Case Study",
      audience: "Marketing Managers",
      matchScore: 89,
      predictedEngagement: "High",
      topics: ["Email Marketing", "Best Practices"],
      metrics: { views: "8.2K", engagement: "38%", shares: 156 },
    },
    {
      title: "Customer Success Story: 300% ROI in 6 Months",
      type: "Video",
      audience: "Sales Teams",
      matchScore: 85,
      predictedEngagement: "Very High",
      topics: ["Case Study", "ROI", "Success Stories"],
      metrics: { views: "15.3K", engagement: "52%", shares: 389 },
    },
    {
      title: "Marketing Analytics Dashboard Template",
      type: "Resource",
      audience: "Analytics Teams",
      matchScore: 82,
      predictedEngagement: "Medium",
      topics: ["Analytics", "Templates", "Dashboard"],
      metrics: { views: "6.7K", engagement: "32%", shares: 98 },
    },
    {
      title: "Social Media Strategy Playbook 2025",
      type: "Whitepaper",
      audience: "Content Marketers",
      matchScore: 78,
      predictedEngagement: "High",
      topics: ["Social Media", "Strategy", "Content"],
      metrics: { views: "9.1K", engagement: "41%", shares: 203 },
    },
  ];

  const segments = [
    { name: "Enterprise Decision Makers", count: 234, engagement: "48%" },
    { name: "Marketing Managers", count: 567, engagement: "35%" },
    { name: "Sales Teams", count: 189, engagement: "42%" },
    { name: "Analytics Teams", count: 145, engagement: "30%" },
  ];

  return (
    <Layout>
      <div className="p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Content Recommendation Engine</h1>
            <p className="text-muted-foreground">
              AI-driven content suggestions based on user behavior and engagement patterns
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <Bot className="w-5 h-5 text-muted-foreground" />
                  <span className="text-xs text-green-600 font-medium">+12</span>
                </div>
                <div className="text-2xl font-bold mb-1">48</div>
                <div className="text-sm text-muted-foreground">Active Recommendations</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <Eye className="w-5 h-5 text-muted-foreground" />
                  <span className="text-xs text-green-600 font-medium">+23%</span>
                </div>
                <div className="text-2xl font-bold mb-1">52.3K</div>
                <div className="text-sm text-muted-foreground">Total Views</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <ThumbsUp className="w-5 h-5 text-muted-foreground" />
                  <span className="text-xs text-green-600 font-medium">+18%</span>
                </div>
                <div className="text-2xl font-bold mb-1">41.5%</div>
                <div className="text-sm text-muted-foreground">Avg. Engagement</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <TrendingUp className="w-5 h-5 text-muted-foreground" />
                  <span className="text-xs text-green-600 font-medium">+15%</span>
                </div>
                <div className="text-2xl font-bold mb-1">1,080</div>
                <div className="text-sm text-muted-foreground">Total Shares</div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recommendations */}
            <div className="lg:col-span-2 space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Top Recommended Content</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recommendations.map((content, i) => (
                    <div
                      key={i}
                      className="p-6 rounded-xl border border-border hover:border-primary/50 hover:shadow-md transition-all"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <Badge className="bg-primary/10 text-primary">{content.type}</Badge>
                            <Badge variant="outline">{content.audience}</Badge>
                          </div>
                          <h3 className="text-lg font-semibold mb-2">{content.title}</h3>
                          <div className="flex flex-wrap gap-2 mb-3">
                            {content.topics.map((topic, j) => (
                              <Badge key={j} variant="outline" className="text-xs">
                                {topic}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="text-right ml-4">
                          <div className="text-3xl font-bold text-primary">{content.matchScore}</div>
                          <div className="text-xs text-muted-foreground">Match Score</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 mb-4 p-4 rounded-lg bg-muted/30">
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">Views</div>
                          <div className="font-semibold">{content.metrics.views}</div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">Engagement</div>
                          <div className="font-semibold text-green-600">
                            {content.metrics.engagement}
                          </div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">Shares</div>
                          <div className="font-semibold">{content.metrics.shares}</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="text-sm">
                          <span className="text-muted-foreground">Predicted Engagement: </span>
                          <span className="font-medium text-green-600">
                            {content.predictedEngagement}
                          </span>
                        </div>
                        <Button variant="outline" size="sm" className="gap-2">
                          View Content <ExternalLink className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Audience Segments */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Target Segments</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {segments.map((segment, i) => (
                    <div key={i} className="p-4 rounded-lg border border-border">
                      <h4 className="font-semibold mb-3">{segment.name}</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Size:</span>
                          <span className="font-medium">{segment.count} users</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Avg. Engagement:</span>
                          <span className="font-medium text-green-600">{segment.engagement}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recommendation Factors</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary mt-1.5" />
                    <p className="text-muted-foreground">User behavior patterns</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary mt-1.5" />
                    <p className="text-muted-foreground">Content engagement history</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary mt-1.5" />
                    <p className="text-muted-foreground">Demographic data</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary mt-1.5" />
                    <p className="text-muted-foreground">Trending topics</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary mt-1.5" />
                    <p className="text-muted-foreground">Conversion likelihood</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ContentRecommender;
