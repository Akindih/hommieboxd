
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'

export default function AddShowPage() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        title: '',
        brand: '',
        season: '',
        year: new Date().getFullYear(),
        date: '',
        location: '',
        venue: '',
        designer: '',
        description: '',
        imageUrl: '',
    })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        try {
            const response = await fetch('/api/shows', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    date: new Date(formData.date).toISOString(),
                }),
            })

            if (response.ok) {
                router.push('/dashboard/shows')
            } else {
                alert('Error creating show')
            }
        } catch (error) {
            console.error('Error:', error)
            alert('Error creating show')
        } finally {
            setLoading(false)
        }
    }

    const handleChange = (field: string, value: string | number) => {
        setFormData(prev => ({ ...prev, [field]: value }))
    }

    return (
        <div className="max-w-2xl">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-2xl font-bold">Add New Show</h1>
                <Button
                    variant="outline"
                    onClick={() => router.push('/dashboard/shows')}
                >
                    Back
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Show Details</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="title">Title *</Label>
                                <Input
                                    id="title"
                                    required
                                    value={formData.title}
                                    onChange={(e) => handleChange('title', e.target.value)}
                                    placeholder="Spring 2024 Ready-to-Wear"
                                />
                            </div>
                            <div>
                                <Label htmlFor="brand">Brand *</Label>
                                <Input
                                    id="brand"
                                    required
                                    value={formData.brand}
                                    onChange={(e) => handleChange('brand', e.target.value)}
                                    placeholder="Chanel"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="season">Season *</Label>
                                <Input
                                    id="season"
                                    required
                                    value={formData.season}
                                    onChange={(e) => handleChange('season', e.target.value)}
                                    placeholder="Spring/Summer 2024"
                                />
                            </div>
                            <div>
                                <Label htmlFor="year">Year *</Label>
                                <Input
                                    id="year"
                                    type="number"
                                    required
                                    value={formData.year}
                                    onChange={(e) => handleChange('year', parseInt(e.target.value))}
                                />
                            </div>
                        </div>

                        <div>
                            <Label htmlFor="date">Date *</Label>
                            <Input
                                id="date"
                                type="datetime-local"
                                required
                                value={formData.date}
                                onChange={(e) => handleChange('date', e.target.value)}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="location">Location</Label>
                                <Input
                                    id="location"
                                    value={formData.location}
                                    onChange={(e) => handleChange('location', e.target.value)}
                                    placeholder="Paris"
                                />
                            </div>
                            <div>
                                <Label htmlFor="venue">Venue</Label>
                                <Input
                                    id="venue"
                                    value={formData.venue}
                                    onChange={(e) => handleChange('venue', e.target.value)}
                                    placeholder="Grand Palais"
                                />
                            </div>
                        </div>

                        <div>
                            <Label htmlFor="designer">Designer</Label>
                            <Input
                                id="designer"
                                value={formData.designer}
                                onChange={(e) => handleChange('designer', e.target.value)}
                                placeholder="Virginie Viard"
                            />
                        </div>

                        <div>
                            <Label htmlFor="description">Description</Label>
                            <Textarea
                                id="description"
                                value={formData.description}
                                onChange={(e) => handleChange('description', e.target.value)}
                                placeholder="Brief description..."
                                rows={3}
                            />
                        </div>

                        <div>
                            <Label htmlFor="imageUrl">Cover Image URL</Label>
                            <Input
                                id="imageUrl"
                                type="url"
                                value={formData.imageUrl}
                                onChange={(e) => handleChange('imageUrl', e.target.value)}
                                placeholder="https://..."
                            />
                        </div>

                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading ? 'Creating...' : 'Create Show'}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}