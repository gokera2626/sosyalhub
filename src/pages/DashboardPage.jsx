
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/store/authStore';
import { usePostsStore } from '@/store/postsStore';
import { useAccountsStore } from '@/store/accountsStore';
import { 
  FileText, 
  Calendar, 
  CheckCircle, 
  Users, 
  Plus,
  TrendingUp,
  Clock,
  Activity
} from 'lucide-react';

function StatCard({ title, value, description, icon: Icon, trend }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">
          {trend && (
            <span className="text-green-600 flex items-center">
              <TrendingUp className="w-3 h-3 mr-1" />
              {trend}
            </span>
          )}
          {description}
        </p>
      </CardContent>
    </Card>
  );
}

function DashboardPage() {
  const { user } = useAuthStore();
  const { posts } = usePostsStore();
  const { accounts } = useAccountsStore();

  const scheduledPosts = posts.filter(post => post.status === 'scheduled');
  const publishedPosts = posts.filter(post => post.status === 'published');
  const connectedAccounts = accounts.filter(account => account.status === 'connected');

  const upcomingPosts = scheduledPosts
    .sort((a, b) => new Date(a.scheduledDate) - new Date(b.scheduledDate))
    .slice(0, 5);

  const recentActivity = [
    {
      id: 1,
      action: 'Post yayınlandı',
      description: 'Instagram\'da "Yeni ürün lansmanı" postu',
      time: '2 saat önce',
      type: 'success'
    },
    {
      id: 2,
      action: 'Hesap bağlandı',
      description: 'LinkedIn hesabı başarıyla bağlandı',
      time: '5 saat önce',
      type: 'info'
    },
    {
      id: 3,
      action: 'Post zamanlandı',
      description: 'Twitter için 3 post zamanlandı',
      time: '1 gün önce',
      type: 'info'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Dashboard - SocialHub</title>
        <meta name="description" content="Sosyal medya hesaplarınızın genel durumunu görüntüleyin ve yönetin." />
      </Helmet>

      <div className="space-y-8">
        {/* Welcome Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold">
            Tekrar hoşgeldin, {user?.name}! 👋
          </h1>
          <p className="text-muted-foreground mt-2">
            Sosyal medya hesaplarınızın durumuna göz atın ve yeni içerikler oluşturun.
          </p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
        >
          <StatCard
            title="Toplam Post"
            value={posts.length}
            description="Bu ay"
            icon={FileText}
            trend="+12%"
          />
          <StatCard
            title="Zamanlanmış"
            value={scheduledPosts.length}
            description="Bekleyen postlar"
            icon={Calendar}
          />
          <StatCard
            title="Yayınlanmış"
            value={publishedPosts.length}
            description="Bu ay"
            icon={CheckCircle}
            trend="+8%"
          />
          <StatCard
            title="Bağlı Hesaplar"
            value={connectedAccounts.length}
            description="Aktif hesaplar"
            icon={Users}
          />
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Hızlı Aksiyonlar</CardTitle>
              <CardDescription>
                Sık kullanılan işlemlere hızlı erişim
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-4">
              <Link to="/create">
                <Button className="gradient-bg hover:opacity-90">
                  <Plus className="w-4 h-4 mr-2" />
                  Post Oluştur
                </Button>
              </Link>
              <Link to="/accounts">
                <Button variant="outline">
                  <Users className="w-4 h-4 mr-2" />
                  Hesap Ekle
                </Button>
              </Link>
              <Link to="/analytics">
                <Button variant="outline">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Analitikleri Gör
                </Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Upcoming Posts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="w-5 h-5 mr-2" />
                  Yaklaşan Postlar
                </CardTitle>
                <CardDescription>
                  Sonraki 5 zamanlanmış post
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingPosts.length > 0 ? (
                  upcomingPosts.map((post) => (
                    <div key={post.id} className="flex items-start space-x-3 p-3 rounded-lg border">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">
                          {post.content.substring(0, 50)}...
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(post.scheduledDate).toLocaleDateString('tr-TR', {
                            day: 'numeric',
                            month: 'short',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                      <div className="flex space-x-1">
                        {post.platforms.map((platform) => (
                          <div
                            key={platform}
                            className="w-6 h-6 rounded bg-primary/10 flex items-center justify-center"
                          >
                            <span className="text-xs font-medium">
                              {platform.charAt(0).toUpperCase()}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Henüz zamanlanmış post yok</p>
                    <Link to="/create">
                      <Button variant="outline" className="mt-2">
                        İlk postunu oluştur
                      </Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Activity className="w-5 h-5 mr-2" />
                  Son Aktivite
                </CardTitle>
                <CardDescription>
                  Hesabınızdaki son hareketler
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className={`w-2 h-2 rounded-full mt-2 ${
                      activity.type === 'success' ? 'bg-green-500' : 'bg-blue-500'
                    }`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">
                        {activity.description}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </>
  );
}

export default DashboardPage;
