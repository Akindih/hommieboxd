import { PrismaClient } from '@prisma/client'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Plus, Eye, Users, Shirt, Heart, MessageSquare } from 'lucide-react'

const prisma = new PrismaClient()

async function getDashboardStats() {
  const [showsCount, usersCount, likesCount, reviewsCount, recentShows] = await Promise.all([
    prisma.show.count(),
    prisma.user.count(),
    prisma.like.count(),
    prisma.review.count(),
    prisma.show.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: {
        _count: {
          select: {
            likes: true,
            reviews: true
          }
        }
      }
    })
  ])

  return {
    showsCount,
    usersCount,
    likesCount,
    reviewsCount,
    recentShows
  }
}

export default async function DashboardPage() {
  const stats = await getDashboardStats()

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Welcome to your fashion admin panel
          </p>
        </div>
        <Link href="/dashboard/shows/add">
          <Button>
            <Plus size={16} className="mr-2" />
            Add Show
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Shows</CardTitle>
                    <Shirt className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{stats.showsCount}</div>
                    <p className="text-xs text-muted-foreground">
                        Runway shows in database
                    </p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{stats.usersCount}</div>
                    <p className="text-xs text-muted-foreground">
                        Registered users
                    </p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Likes</CardTitle>
                    <Heart className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{stats.likesCount}</div>
                    <p className="text-xs text-muted-foreground">
                        Show likes
                    </p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Reviews</CardTitle>
                    <MessageSquare className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{stats.reviewsCount}</div>
                    <p className="text-xs text-muted-foreground">
                        User reviews
                    </p>
                </CardContent>
            </Card>
        </div>

        {/* Recent Shows */}
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle>Recent Shows</CardTitle>
                    <Link href="/dashboard/shows">
                        <Button variant="outline" size="sm">
                            <Eye size={14} className="mr-1" />
                            View All
                        </Button>
                    </Link>
                </div>
            </CardHeader>
            <CardContent>
                {stats.recentShows.length === 0 ? (
                    <div className="text-center py-8">
                        <Shirt className="mx-auto h-12 w-12 text-gray-400" />
                        <h3 className="mt-2 text-sm font-medium text-gray-900">No shows yet</h3>
                        <p className="mt-1 text-sm text-gray-500">
                            Get started by adding your first runway show.
                        </p>
                        <div className="mt-6">
                            <Link href="/dashboard/shows/add">
                                <Button>
                                    <Plus size={16} className="mr-2" />
                                    Add Show
                                </Button>
                            </Link>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {stats.recentShows.map((show) => (
                            <div
                                key={show.id}
                                className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                            >
                                <div className="flex items-center space-x-4">
                                    {show.imageUrl && (
                                        <img
                                            src={show.imageUrl}
                                            alt={show.title}
                                            className="w-12 h-16 object-cover rounded"
                                        />
                                    )}
                                    <div>
                                        <h4 className="font-medium text-gray-900">{show.title}</h4>
                                        <p className="text-sm text-gray-600">
                                            {show.brand} • {show.season}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            {new Date(show.date).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center space-x-6 text-sm text-gray-500">
                                    <div className="flex items-center">
                                        <Heart size={14} className="mr-1" />
                                        {show._count.likes}
                                    </div>
                                    <div className="flex items-center">
                                        <MessageSquare size={14} className="mr-1" />
                                        {show._count.reviews}
                                    </div>
                                    <Link href={`/shows/${show.id}`}>
                                        <Button variant="ghost" size="sm">
                                            <Eye size={14} />
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
            <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <Link href="/dashboard/shows/add">
                        <Button variant="outline" className="w-full justify-start h-auto p-4">
                            <div className="flex items-center space-x-3">
                                <Plus className="h-5 w-5" />
                                <div className="text-left">
                                    <div className="font-medium">Add New Show</div>
                                    <div className="text-sm text-gray-500">Create a new runway show entry</div>
                                </div>
                            </div>
                        </Button>
                    </Link>

                    <Link href="/dashboard/shows">
                        <Button variant="outline" className="w-full justify-start h-auto p-4">
                            <div className="flex items-center space-x-3">
                                <Shirt className="h-5 w-5" />
                                <div className="text-left">
                                    <div className="font-medium">Manage Shows</div>
                                    <div className="text-sm text-gray-500">Edit or delete existing shows</div>
                                </div>
                            </div>
                        </Button>
                    </Link>

                    <Link href="/dashboard/users">
                        <Button variant="outline" className="w-full justify-start h-auto p-4">
                            <div className="flex items-center space-x-3">
                                <Users className="h-5 w-5" />
                                <div className="text-left">
                                    <div className="font-medium">Manage Users</div>
                                    <div className="text-sm text-gray-500">View and moderate users</div>
                                </div>
                            </div>
                        </Button>
                    </Link>
                </div>
            </CardContent>
        </Card>
    </div>
  )
}
