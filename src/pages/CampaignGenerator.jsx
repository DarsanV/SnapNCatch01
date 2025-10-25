import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mail, MessageSquare, MessageCircle, Sparkles } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const CampaignGenerator = () => {
  const [selectedChannel, setSelectedChannel] = useState("email");
  const [segment, setSegment] = useState("Premium Customers");
  const [tone, setTone] = useState("Professional");
  const [goal, setGoal] = useState("Drive Sales");
  const { toast } = useToast();

  const channels = [
    { id: "email", label: "Email", icon: Mail },
    { id: "sms", label: "SMS", icon: MessageSquare },
    { id: "whatsapp", label: "WhatsApp", icon: MessageCircle },
  ];

  const campaigns = [
    {
      title: "Spring Sale Launch",
      channel: "email",
      segment: "Premium Customers",
      status: "Active",
      engagement: "32%",
      generated: "AI Generated",
    },
    {
      title: "Product Update Announcement",
      channel: "sms",
      segment: "All Users",
      status: "Scheduled",
      engagement: "—",
      generated: "AI Generated",
    },
    {
      title: "Customer Success Stories",
      channel: "whatsapp",
      segment: "Engaged Users",
      status: "Draft",
      engagement: "—",
      generated: "AI Generated",
    },
  ];

  const handleGenerateCampaign = () => {
    toast({
      title: "Campaign Generated!",
      description: `New ${selectedChannel} campaign for ${segment} has been created with ${tone.toLowerCase()} tone.`,
    });
  };

  const handleEditMessage = () => {
    toast({
      title: "Edit Mode",
      description: "Opening campaign editor...",
    });
  };

  const handleSendCampaign = () => {
    toast({
      title: "Campaign Sent!",
      description: "Your campaign has been sent to 12,450 contacts.",
    });
  };

  return (
    <Layout>
      <div className="p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">Campaign Generator</h1>
              <p className="text-muted-foreground">
                AI-powered multi-channel campaign creation with personalized messaging
              </p>
            </div>
            <Button className="gap-2" onClick={handleGenerateCampaign}>
              <Sparkles className="w-4 h-4" />
              Generate New Campaign
            </Button>
          </div>

          {/* Channel Selector */}
          <Card>
            <CardHeader>
              <CardTitle>Select Channel</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                {channels.map((channel) => {
                  const Icon = channel.icon;
                  return (
                    <button
                      key={channel.id}
                      onClick={() => setSelectedChannel(channel.id)}
                      className={`flex items-center gap-3 px-6 py-4 rounded-xl border-2 transition-all ${
                        selectedChannel === channel.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{channel.label}</span>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Campaign Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Campaign Preview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-6 rounded-lg bg-muted/50 border border-border">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Badge className="bg-primary/10 text-primary">AI Generated</Badge>
                      <Badge variant="outline">Personalized</Badge>
                    </div>
                    
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Subject: Exclusive Spring Offer Just For You!</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Hi [First Name],
                        <br /><br />
                        We noticed you've been browsing our new spring collection. As a valued customer, 
                        we're excited to offer you an exclusive 25% discount on your next purchase!
                        <br /><br />
                        Use code: SPRING25 at checkout before [Date]
                        <br /><br />
                        Shop now and refresh your wardrobe for the season!
                        <br /><br />
                        Best regards,<br />
                        The Team
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1" onClick={handleEditMessage}>
                    Edit Message
                  </Button>
                  <Button className="flex-1" onClick={handleSendCampaign}>
                    Send Campaign
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Campaign Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Target Segment</label>
                  <select 
                    className="w-full px-3 py-2 rounded-lg border border-input bg-background"
                    value={segment}
                    onChange={(e) => setSegment(e.target.value)}
                  >
                    <option>Premium Customers</option>
                    <option>All Users</option>
                    <option>Engaged Users</option>
                    <option>New Subscribers</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Tone</label>
                  <select 
                    className="w-full px-3 py-2 rounded-lg border border-input bg-background"
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                  >
                    <option>Professional</option>
                    <option>Casual</option>
                    <option>Enthusiastic</option>
                    <option>Formal</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Campaign Goal</label>
                  <select 
                    className="w-full px-3 py-2 rounded-lg border border-input bg-background"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                  >
                    <option>Drive Sales</option>
                    <option>Increase Engagement</option>
                    <option>Build Awareness</option>
                    <option>Nurture Leads</option>
                  </select>
                </div>

                <div className="pt-4 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Estimated Reach</span>
                    <span className="font-semibold">12,450 contacts</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Expected Engagement</span>
                    <span className="font-semibold">28-35%</span>
                  </div>
                </div>

                <Button className="w-full gap-2 mt-4" onClick={handleGenerateCampaign}>
                  <Sparkles className="w-4 h-4" />
                  Generate Campaign
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Recent Campaigns */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Campaigns</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {campaigns.map((campaign, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                        <Mail className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h4 className="font-medium">{campaign.title}</h4>
                        <p className="text-sm text-muted-foreground">{campaign.segment}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="text-sm font-medium">Engagement</p>
                        <p className="text-sm text-muted-foreground">{campaign.engagement}</p>
                      </div>
                      <Badge variant={campaign.status === "Active" ? "default" : "outline"}>
                        {campaign.status}
                      </Badge>
                    </div>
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

export default CampaignGenerator;
