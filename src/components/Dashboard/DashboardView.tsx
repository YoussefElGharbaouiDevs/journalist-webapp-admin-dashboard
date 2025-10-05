import React from 'react';
import { FileText, Users, Eye, TrendingUp, Clock, CheckCircle, AlertCircle, XCircle } from 'lucide-react';
import StatsCard from './StatsCard';
import { mockAnalytics, mockArticles } from '../../data/mockData';
import { useAuth } from '../../contexts/AuthContext';

const DashboardView: React.FC = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  const recentArticles = mockArticles
    .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
    .slice(0, 5);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'published':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'draft':
        return <AlertCircle className="h-4 w-4 text-gray-500" />;
      case 'rejected':
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'draft':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Welcome back, {user?.full_name}!
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Here's what's happening with your news platform today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Articles"
          value={mockAnalytics.total_articles}
          change="+12% from last month"
          changeType="positive"
          icon={FileText}
          color="blue"
        />
        
        {isAdmin && (
          <StatsCard
            title="Active Users"
            value={mockAnalytics.total_users}
            change="+3 new this week"
            changeType="positive"
            icon={Users}
            color="green"
          />
        )}
        
        <StatsCard
          title="Monthly Views"
          value={mockAnalytics.monthly_views.toLocaleString()}
          change="+15.3% from last month"
          changeType="positive"
          icon={Eye}
          color="purple"
        />
        
        <StatsCard
          title="Pending Articles"
          value={mockAnalytics.pending_articles}
          change="Needs review"
          changeType="neutral"
          icon={Clock}
          color="yellow"
        />
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Articles */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Recent Articles
            </h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentArticles.map((article) => (
                <div key={article.id} className="flex items-start space-x-4">
                  <img
                    src={article.image_url}
                    alt={article.title.fr}
                    className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-gray-900 dark:text-white line-clamp-2">
                      {article.title.fr}
                    </h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(article.status)}`}>
                        {getStatusIcon(article.status)}
                        <span className="ml-1 capitalize">{article.status}</span>
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {article.author?.full_name}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Quick Actions
            </h3>
          </div>
          <div className="p-6">
            <div className="space-y-3">
              <button className="w-full flex items-center justify-center space-x-2 bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition-colors">
                <FileText className="h-4 w-4" />
                <span>Create New Article</span>
              </button>
              
              {isAdmin && (
                <>
                  <button className="w-full flex items-center justify-center space-x-2 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
                    <Users className="h-4 w-4" />
                    <span>Add New User</span>
                  </button>
                  
                  <button className="w-full flex items-center justify-center space-x-2 bg-yellow-600 text-white py-2 px-4 rounded-lg hover:bg-yellow-700 transition-colors">
                    <Clock className="h-4 w-4" />
                    <span>Review Pending ({mockAnalytics.pending_articles})</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;