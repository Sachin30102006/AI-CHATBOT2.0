import { motion } from 'motion/react';
import { User, Mail, Calendar, MapPin, Edit, Camera, Award, TrendingUp, MessageSquare, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';

export function ProfilePage() {
  const stats = [
    { icon: MessageSquare, label: 'Messages', value: '1,234', color: 'from-blue-500 to-cyan-500' },
    { icon: Clock, label: 'Hours Active', value: '156', color: 'from-purple-500 to-pink-500' },
    { icon: TrendingUp, label: 'Streak Days', value: '42', color: 'from-orange-500 to-red-500' },
    { icon: Award, label: 'Achievements', value: '18', color: 'from-green-500 to-emerald-500' },
  ];

  const achievements = [
    { name: 'Early Adopter', description: 'Joined in the first month', earned: true },
    { name: 'Chat Master', description: '1000+ messages sent', earned: true },
    { name: 'Night Owl', description: 'Active after midnight', earned: true },
    { name: 'Power User', description: '100 consecutive days', earned: false },
  ];

  return (
    <div className="flex-1 flex flex-col px-8 py-8 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto w-full space-y-8"
      >
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm hover:border-purple-500/30 transition-all"
        >
          <div className="flex items-start gap-6">
            {/* Avatar */}
            <div className="relative group">
              <Avatar className="w-24 h-24 border-2 border-purple-500/30">
                <AvatarFallback className="text-2xl bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                  DP
                </AvatarFallback>
              </Avatar>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute bottom-0 right-0 p-2 rounded-full bg-purple-500 hover:bg-purple-600 transition-colors shadow-lg"
              >
                <Camera size={16} className="text-white" />
              </motion.button>
            </div>

            {/* Profile Info */}
            <div className="flex-1 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-3xl bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                    Your Name
                  </h1>
                  <p className="text-gray-400">@username</p>
                </div>
                <Button
                  variant="outline"
                  className="border-purple-500/30 text-purple-400 hover:bg-purple-500/10"
                >
                  <Edit size={16} className="mr-2" />
                  Edit Profile
                </Button>
              </div>

              <p className="text-gray-300">
                AI enthusiast and creative thinker. Always exploring new ideas and pushing boundaries.
              </p>

              <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <Mail size={16} className="text-purple-400" />
                  <span>user@example.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-purple-400" />
                  <span>San Francisco, CA</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-purple-400" />
                  <span>Joined January 2024</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -4 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:border-purple-500/30 transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <stat.icon className="w-5 h-5 text-purple-400" />
              </div>
              <p className={`text-3xl bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-1`}>
                {stat.value}
              </p>
              <p className="text-sm text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:border-purple-500/30 transition-all"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20">
              <Award className="w-5 h-5 text-purple-400" />
            </div>
            <h2 className="text-2xl text-white">Achievements</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className={`p-4 rounded-xl border transition-all ${
                  achievement.earned
                    ? 'bg-purple-500/10 border-purple-500/30'
                    : 'bg-white/5 border-white/10 opacity-50'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-white">{achievement.name}</h3>
                  {achievement.earned && (
                    <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
                      ✓
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-gray-400">{achievement.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Activity History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:border-purple-500/30 transition-all"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20">
              <Clock className="w-5 h-5 text-purple-400" />
            </div>
            <h2 className="text-2xl text-white">Recent Activity</h2>
          </div>

          <div className="space-y-4">
            {[
              { action: 'Started a new conversation', time: '2 hours ago' },
              { action: 'Updated profile picture', time: '1 day ago' },
              { action: 'Earned "Chat Master" achievement', time: '3 days ago' },
              { action: 'Changed password', time: '1 week ago' },
            ].map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.3 + index * 0.1 }}
                className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
              >
                <p className="text-gray-300">{activity.action}</p>
                <p className="text-sm text-gray-500">{activity.time}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.7 }}
          className="pt-6 pb-8"
        >
          <Separator className="bg-white/10 mb-6" />
          <div className="flex justify-center">
            <Button
              variant="outline"
              className="border-white/10 text-gray-400 hover:bg-white/5"
            >
              Export Profile Data
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
