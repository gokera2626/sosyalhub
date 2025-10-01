
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import { 
  TrendingUp, 
  Users, 
  Clock, 
  Star, 
  Download,
  Instagram,
  Twitter,
  Facebook,
  Linkedin
} from 'lucide-react';

const engagementData = [
  { name: 'Pzt', Etkileşim: 4000 },
  { name: 'Sal', Etkileşim: 3000 },
  { name: 'Çar', Etkileşim: 2000 },
  { name: 'Per', Etkileşim: 2780 },
  { name: 'Cum', Etkileşim: 1890 },
  { name: 'Cmt', Etkileşim: 2390 },
  { name: 'Paz', Etkileşim: 3490 },
];

const postsByPlatformData = [
  { name: 'Instagram', Postlar: 12 },
  { name: 'Twitter', Postlar: 8 },
  { name: 'Facebook', Postlar: 5 },
  { name: 'LinkedIn', Postlar: 9 },
];

const topPosts = [
  { id: 1, content: 'Yeni ürün lansmanımız...', reach: 12500, engagement: '8.2%' },
  { id: 2, content: 'Ekipçe kutlama yapıyoruz...', reach: 9800, engagement: '7.5%' },
  { id: 3, content: 'Haftanın ipucu: Verimlilik...', reach: 8500, engagement: '6.9%' },
];

const platformGrowth = [
  { platform: 'instagram', icon: Instagram, growth: '+12%', color: 'text-purple-500' },
  { platform: 'twitter', icon: Twitter, growth: '+8%', color: 'text-blue-500' },
  { platform: 'facebook', icon: Facebook, growth: '+5%', color: 'text-blue-600' },
  { platform: 'linkedin', icon: Linkedin, growth: '+15%', color: 'text-blue-700' },
];

function StatCard({ title, value, icon: Icon, trend }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {trend && (
          <p className="text-xs text-muted-foreground">
            <span className="text-green-600">{trend}</span> son 30 güne göre
          </p>
        )}
      </CardContent>
    </Card>
  );
}

function AnalyticsPage() {
  const [dateRange, setDateRange] = useState('30d');
  const { toast } = useToast();

  const handleExport = () => {
    toast({
      title: '🚧 Bu özellik henüz hazır değil',
      description: 'Veri dışa aktarma özelliği yakında eklenecek! 🚀'
    });
  };

  return (
    <>
      <Helmet>
        <title>Analitik - SocialHub</title>
        <meta name="description" content="Sosyal medya performansınızı detaylı analitiklerle takip edin." />
      </Helmet>

      <div className="space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold">Performans Analitiği</h1>
            <p className="text-muted-foreground mt-2">
              Sosyal medya stratejinizin başarısını ölçün
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <Select value={dateRange} onValueChange={setDateRange}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">Son 7 Gün</SelectItem>
                <SelectItem value="30d">Son 30 Gün</SelectItem>
                <SelectItem value="90d">Son 90 Gün</SelectItem>
              </SelectContent>
            </Select>
            
            <Button variant="outline" onClick={handleExport}>
              <Download className="w-4 h-4 mr-2" />
              Dışa Aktar
            </Button>
          </div>
        </motion.div>

        {/* Top Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
        >
          <StatCard title="Toplam Erişim" value="1.2M" icon={Users} trend="+15.2%" />
          <StatCard title="Etkileşim Oranı" value="4.8%" icon={TrendingUp} trend="+0.5%" />
          <StatCard title="En İyi Paylaşım Saati" value="18:00" icon={Clock} />
          <StatCard title="En İyi Platform" value="LinkedIn" icon={Star} />
        </motion.div>

        {/* Charts */}
        <div className="grid gap-6 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Zamana Göre Etkileşim</CardTitle>
                <CardDescription>Son 7 gündeki etkileşim trendi</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={engagementData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="Etkileşim" stroke="#8B5CF6" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Platforma Göre Postlar</CardTitle>
                <CardDescription>Son 30 gündeki post dağılımı</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={postsByPlatformData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="Postlar" fill="#3B82F6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Top Performing Posts & Platform Growth */}
        <div className="grid gap-6 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>En İyi Performans Gösteren Postlar</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topPosts.map(post => (
                    <div key={post.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <p className="text-sm font-medium truncate flex-1 mr-4">{post.content}</p>
                      <div className="flex items-center space-x-4 text-sm">
                        <span className="text-muted-foreground">Erişim: {post.reach.toLocaleString()}</span>
                        <span className="font-semibold">{post.engagement}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Platform Büyümesi</CardTitle>
                <CardDescription>Takipçi sayısındaki artış</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                {platformGrowth.map(p => {
                  const Icon = p.icon;
                  return (
                    <div key={p.platform} className="flex items-center space-x-3 p-3 border rounded-lg">
                      <Icon className={`w-8 h-8 ${p.color}`} />
                      <div>
                        <p className="font-medium capitalize">{p.platform}</p>
                        <p className="text-lg font-bold text-green-600">{p.growth}</p>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </>
  );
}

export default AnalyticsPage;
