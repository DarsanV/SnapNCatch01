import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Target, TrendingUp, Clock, Mail, Upload, Search } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const LeadScorer = () => {
  const [uploadedData, setUploadedData] = useState(null);
  const [keyword, setKeyword] = useState("");
  const [filteredLeads, setFilteredLeads] = useState([]);
  const { toast } = useToast();

  const allLeads = [
    {
      name: "Sarah Johnson",
      company: "TechCorp Inc.",
      score: 92,
      tier: "Hot",
      engagement: "Very High",
      lastActivity: "2 hours ago",
      email: "sarah.j@techcorp.com",
      factors: ["Opened 5 emails", "Visited pricing page 3x", "Downloaded whitepaper"],
      keywords: ["techcorp", "enterprise", "saas", "pricing"],
    },
    {
      name: "Michael Chen",
      company: "Digital Solutions",
      score: 85,
      tier: "Hot",
      engagement: "High",
      lastActivity: "5 hours ago",
      email: "m.chen@digitalsol.com",
      factors: ["Attended webinar", "Clicked CTA 2x", "Shared content"],
      keywords: ["digital", "solutions", "marketing", "automation"],
    },
    {
      name: "Emma Williams",
      company: "Growth Partners",
      score: 78,
      tier: "Warm",
      engagement: "High",
      lastActivity: "1 day ago",
      email: "emma@growthp.com",
      factors: ["Multiple page visits", "Downloaded case study", "Form submission"],
      keywords: ["growth", "partners", "consulting", "strategy"],
    },
    {
      name: "David Martinez",
      company: "Innovation Labs",
      score: 65,
      tier: "Warm",
      engagement: "Medium",
      lastActivity: "2 days ago",
      email: "d.martinez@innolabs.com",
      factors: ["Opened 3 emails", "Social media engagement", "Newsletter subscriber"],
      keywords: ["innovation", "labs", "technology", "research"],
    },
    {
      name: "Lisa Anderson",
      company: "Future Systems",
      score: 52,
      tier: "Cold",
      engagement: "Low",
      lastActivity: "1 week ago",
      email: "l.anderson@futuresys.com",
      factors: ["Single email open", "Brief website visit", "No CTA clicks"],
      keywords: ["future", "systems", "software", "development"],
    },
  ];

  const [displayLeads, setDisplayLeads] = useState(allLeads);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const data = event.target.result;
          setUploadedData(data);
          toast({
            title: "File Uploaded Successfully!",
            description: `Analyzing ${file.name}...`,
          });
          
          // Simulate analysis
          setTimeout(() => {
            const sortedByScore = [...allLeads].sort((a, b) => b.score - a.score);
            setDisplayLeads(sortedByScore);
            toast({
              title: "Analysis Complete",
              description: "Leads have been ranked by conversion potential.",
            });
          }, 1500);
        } catch (error) {
          toast({
            title: "Error",
            description: "Failed to process the file.",
            variant: "destructive",
          });
        }
      };
      
      if (file.name.endsWith('.csv') || file.name.endsWith('.json')) {
        reader.readAsText(file);
      } else {
        toast({
          title: "Invalid File",
          description: "Please upload a CSV or JSON file.",
          variant: "destructive",
        });
      }
    }
  };

  const handleKeywordSearch = () => {
    if (!keyword.trim()) {
      setDisplayLeads(allLeads);
      toast({
        title: "Search Cleared",
        description: "Showing all leads.",
      });
      return;
    }

    const filtered = allLeads.filter(lead => {
      const searchTerm = keyword.toLowerCase();
      return (
        lead.name.toLowerCase().includes(searchTerm) ||
        lead.company.toLowerCase().includes(searchTerm) ||
        lead.email.toLowerCase().includes(searchTerm) ||
        lead.keywords.some(kw => kw.toLowerCase().includes(searchTerm))
      );
    });

    setDisplayLeads(filtered);
    setFilteredLeads(filtered);
    
    toast({
      title: "Search Results",
      description: `Found ${filtered.length} matching lead(s) for "${keyword}"`,
    });
  };

  const getTierColor = (tier) => {
    switch (tier) {
      case "Hot":
        return "bg-red-50 text-red-700 border-red-200";
      case "Warm":
        return "bg-orange-50 text-orange-700 border-orange-200";
      default:
        return "bg-blue-50 text-blue-700 border-blue-200";
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return "text-red-600";
    if (score >= 60) return "text-orange-600";
    return "text-blue-600";
  };

  return (
    <Layout>
      <div className="p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Smart Lead Scorer</h1>
            <p className="text-muted-foreground">
              AI-powered lead scoring with predictive conversion probability
            </p>
          </div>

          {/* File Upload & Keyword Search */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="w-5 h-5" />
                  Upload Lead Data
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    Upload a CSV or JSON file with lead information to analyze and score
                  </p>
                  <Input
                    type="file"
                    accept=".csv,.json"
                    onChange={handleFileUpload}
                    className="cursor-pointer"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="w-5 h-5" />
                  Keyword Search
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    Search leads by company name, keywords, or other attributes
                  </p>
                  <div className="flex gap-2">
                    <Input
                      type="text"
                      placeholder="Enter keyword (e.g., techcorp, marketing)"
                      value={keyword}
                      onChange={(e) => setKeyword(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleKeywordSearch()}
                    />
                    <Button onClick={handleKeywordSearch}>
                      <Search className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <Target className="w-5 h-5 text-muted-foreground" />
                  <span className="text-xs text-green-600 font-medium">+23</span>
                </div>
                <div className="text-2xl font-bold mb-1">{displayLeads.length}</div>
                <div className="text-sm text-muted-foreground">Total Leads</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <TrendingUp className="w-5 h-5 text-red-500" />
                  <span className="text-xs text-green-600 font-medium">+8</span>
                </div>
                <div className="text-2xl font-bold mb-1">
                  {displayLeads.filter(l => l.score >= 80).length}
                </div>
                <div className="text-sm text-muted-foreground">Hot Leads (80+)</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <Clock className="w-5 h-5 text-orange-500" />
                  <span className="text-xs text-green-600 font-medium">+12</span>
                </div>
                <div className="text-2xl font-bold mb-1">
                  {displayLeads.filter(l => l.score >= 60 && l.score < 80).length}
                </div>
                <div className="text-sm text-muted-foreground">Warm Leads (60-79)</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <Mail className="w-5 h-5 text-muted-foreground" />
                  <span className="text-xs text-red-600 font-medium">-3</span>
                </div>
                <div className="text-2xl font-bold mb-1">
                  {displayLeads.filter(l => l.score < 60).length}
                </div>
                <div className="text-sm text-muted-foreground">Cold Leads (&lt;60)</div>
              </CardContent>
            </Card>
          </div>

          {/* Lead List */}
          <Card>
            <CardHeader>
              <CardTitle>
                Lead Scoring Dashboard
                {keyword && ` - Results for "${keyword}"`}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {displayLeads.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">
                    No leads found matching your search criteria.
                  </p>
                ) : (
                  displayLeads.map((lead, i) => (
                    <div
                      key={i}
                      className="p-6 rounded-xl border border-border hover:border-primary/50 hover:shadow-md transition-all"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-semibold">{lead.name}</h3>
                            <Badge className={getTierColor(lead.tier)}>{lead.tier} Lead</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-1">{lead.company}</p>
                          <p className="text-sm text-muted-foreground">{lead.email}</p>
                        </div>

                        <div className="text-right">
                          <div className={`text-4xl font-bold ${getScoreColor(lead.score)}`}>
                            {lead.score}
                          </div>
                          <div className="text-sm text-muted-foreground">Score</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">Engagement Level</div>
                          <div className="font-medium">{lead.engagement}</div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">Last Activity</div>
                          <div className="font-medium">{lead.lastActivity}</div>
                        </div>
                      </div>

                      <div>
                        <div className="text-sm text-muted-foreground mb-2">Key Factors</div>
                        <div className="flex flex-wrap gap-2">
                          {lead.factors.map((factor, j) => (
                            <Badge key={j} variant="outline" className="bg-primary/5">
                              {factor}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          {/* Scoring Explanation */}
          <Card>
            <CardHeader>
              <CardTitle>How Lead Scoring Works</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-red-100 text-red-600 flex items-center justify-center font-bold">
                      80+
                    </div>
                    Hot Leads
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    High engagement, multiple touchpoints, strong buying signals. Ready for sales outreach.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
                      60-79
                    </div>
                    Warm Leads
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Moderate engagement, showing interest. Continue nurturing with targeted content.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                      &lt;60
                    </div>
                    Cold Leads
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Low engagement or early stage. Maintain presence through newsletters and awareness campaigns.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default LeadScorer;
