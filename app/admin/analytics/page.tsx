'use client';

import { useEffect, useState } from 'react';
import { supabaseAdmin } from '@/utils/supabase';
import { Button } from "@/components/ui/button";
import { useRouter } from 'next/navigation';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { format, subDays, startOfDay, endOfDay } from 'date-fns';
import { ptBR } from 'date-fns/locale';

type EventCount = {
  event_type: string;
  count: number;
  date: string;
  button_location?: string;
  user_id?: string;
};

type EventsByUser = {
  user_id: string;
  count: number;
  first_seen: string;
  last_seen: string;
};

type DailyCount = {
  date: string;
  event_type: string;
  count: number;
};

// Add new types for our stats
type VideoStats = {
  total_unique_users: number;
  percentage_of_plays: number;
};

// Add new type for unique pageviews
type UniquePageviews = {
  total_unique_users: number;
};

// Helper function for location display names
const getLocationDisplay = (location: string) => {
  switch (location) {
    case 'hero_section':
      return 'Seção Principal';
    case 'below_ai_video':
      return 'Abaixo do Vídeo IA';
    case 'crm_section':
      return 'Seção CRM';
    case 'faq_section':
      return 'Seção FAQ';
    default:
      return location;
  }
};

export default function Analytics() {
  const [eventCounts, setEventCounts] = useState<EventCount[]>([]);
  const [userCounts, setUserCounts] = useState<EventsByUser[]>([]);
  const [dailyCounts, setDailyCounts] = useState<DailyCount[]>([]);
  const [reach2MinStats, setReach2MinStats] = useState<VideoStats | null>(null);
  const [vslCompleteStats, setVslCompleteStats] = useState<VideoStats | null>(null);
  // Add new state for unique pageviews
  const [uniquePageviews, setUniquePageviews] = useState<UniquePageviews | null>(null);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState(subDays(new Date(), 7));
  const [endDate, setEndDate] = useState(new Date());
  const router = useRouter();

  useEffect(() => {
    // Check if we're in the browser and if Supabase is configured
    if (typeof window === 'undefined') return;
    
    // Check authentication
    const isAuthenticated = document.cookie.includes('sabioadv_admin_auth=true');
    if (!isAuthenticated) {
      router.push('/');
      return;
    }
    fetchData();
  }, [startDate, endDate, router]);

  const fetchData = async () => {
    // Only run in browser
    if (typeof window === 'undefined') return;
    
    try {
      setLoading(true);
      
      // Get unique pageviews
      const { data: pageviewData, error: pageviewError } = await supabaseAdmin
        .rpc('get_unique_pageviews', {
          start_date: startOfDay(startDate).toISOString(),
          end_date: endOfDay(endDate).toISOString()
        });

      if (pageviewError) throw pageviewError;
      setUniquePageviews(pageviewData?.[0] || null);

      // Get counts by event type
      const { data: eventData, error: eventError } = await supabaseAdmin
        .rpc('get_event_counts', {
          start_date: startOfDay(startDate).toISOString(),
          end_date: endOfDay(endDate).toISOString()
        });

      if (eventError) throw eventError;
      
      // Log the event data for debugging
      console.log('Event Data:', eventData);
      console.log('Button Clicks:', eventData?.filter((e: EventCount) => e.event_type === 'button_click'));
      
      setEventCounts(eventData || []);

      // Get counts by user
      const { data: userData, error: userError } = await supabaseAdmin
        .rpc('get_user_counts', {
          start_date: startOfDay(startDate).toISOString(),
          end_date: endOfDay(endDate).toISOString()
        });

      if (userError) throw userError;
      setUserCounts(userData || []);

      // Get daily counts
      const { data: dailyData, error: dailyError } = await supabaseAdmin
        .rpc('get_daily_counts', {
          start_date: startOfDay(startDate).toISOString(),
          end_date: endOfDay(endDate).toISOString()
        });

      if (dailyError) throw dailyError;
      setDailyCounts(dailyData || []);

      // Get 2min reach stats
      const { data: reach2MinData, error: reach2MinError } = await supabaseAdmin
        .rpc('get_reach_2min_stats', {
          start_date: startOfDay(startDate).toISOString(),
          end_date: endOfDay(endDate).toISOString()
        });

      if (reach2MinError) throw reach2MinError;
      setReach2MinStats(reach2MinData?.[0] || null);

      // Get VSL complete stats
      const { data: vslCompleteData, error: vslCompleteError } = await supabaseAdmin
        .rpc('get_vsl_complete_stats', {
          start_date: startOfDay(startDate).toISOString(),
          end_date: endOfDay(endDate).toISOString()
        });

      if (vslCompleteError) throw vslCompleteError;
      setVslCompleteStats(vslCompleteData?.[0] || null);

    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    // Remove both cookie and localStorage
    document.cookie = 'sabioadv_admin_auth=false; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    localStorage.removeItem('sabioadv_admin_auth');
    router.push('/');
  };

  const getEventTypeDisplay = (type: string) => {
    switch (type) {
      case 'pageview':
        return 'Visualizações de Página';
      case 'vsl_play':
        return 'Reproduções do VSL';
      case 'button_click':
        return 'Cliques em Botões';
      case 'ai_video_play':
        return 'Reproduções do Vídeo IA';
      case 'reach_2min':
        return 'Alcançaram 2 Minutos';
      case 'vsl_complete':
        return 'Completaram o VSL';
      default:
        return type;
    }
  };

  // Prepare data for the chart
  const chartData = dailyCounts.reduce((acc, curr) => {
    const date = format(new Date(curr.date), 'dd/MM');
    const existing = acc.find(item => item.date === date);
    
    if (existing) {
      existing[curr.event_type] = curr.count;
    } else {
      acc.push({
        date,
        [curr.event_type]: curr.count
      });
    }
    
    return acc;
  }, [] as any[]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-[#a3ff00] text-xl">Carregando análises...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-[#a3ff00]">Análises SábioAdv</h1>
          <Button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white"
          >
            Sair
          </Button>
        </div>

        {/* Date Filter */}
        <div className="bg-black/50 border border-[#a3ff00]/20 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-[#f5f5f0] mb-4">Filtrar por Data</h2>
          <div className="flex gap-4 items-center">
            <div>
              <label className="block text-sm text-[#f5f5f0] mb-2">Data Inicial</label>
              <DatePicker
                selected={startDate}
                onChange={(date) => setStartDate(date || new Date())}
                selectsStart
                startDate={startDate}
                endDate={endDate}
                maxDate={endDate}
                className="bg-black text-white border border-[#a3ff00]/20 rounded-lg p-2"
                dateFormat="dd/MM/yyyy"
                locale={ptBR}
              />
            </div>
            <div>
              <label className="block text-sm text-[#f5f5f0] mb-2">Data Final</label>
              <DatePicker
                selected={endDate}
                onChange={(date) => setEndDate(date || new Date())}
                selectsEnd
                startDate={startDate}
                endDate={endDate}
                minDate={startDate}
                maxDate={new Date()}
                className="bg-black text-white border border-[#a3ff00]/20 rounded-lg p-2"
                dateFormat="dd/MM/yyyy"
                locale={ptBR}
              />
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-black/50 border border-[#a3ff00]/20 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-[#f5f5f0] mb-4">Evolução dos Eventos</h2>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#a3ff00" opacity={0.1} />
                <XAxis dataKey="date" stroke="#f5f5f0" />
                <YAxis stroke="#f5f5f0" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#000', 
                    border: '1px solid rgba(163, 255, 0, 0.2)',
                    borderRadius: '8px'
                  }}
                  labelStyle={{ color: '#f5f5f0' }}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="pageview" 
                  name="Visualizações de Página"
                  stroke="#a3ff00" 
                  strokeWidth={2}
                />
                <Line 
                  type="monotone" 
                  dataKey="vsl_play" 
                  name="Reproduções do VSL"
                  stroke="#00a3ff" 
                  strokeWidth={2}
                />
                <Line 
                  type="monotone" 
                  dataKey="button_click" 
                  name="Cliques em Botões"
                  stroke="#ff00a3" 
                  strokeWidth={2}
                />
                <Line 
                  type="monotone" 
                  dataKey="ai_video_play" 
                  name="Reproduções do Vídeo IA"
                  stroke="#ffa300" 
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Funnel Section */}
        <div className="bg-black/50 border border-[#a3ff00]/20 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-[#f5f5f0] mb-6 text-center">Funil de Conversão</h2>
          
          {(() => {
            // Get unique pageviews from the new state
            const totalUniquePageviews = uniquePageviews?.total_unique_users || 0;

            // Get unique VSL plays (already unique by user_id from SQL)
            const uniqueVslPlays = eventCounts.reduce((sum, event) => 
              event.event_type === 'vsl_play' ? sum + event.count : sum, 0
            );

            // Get reach 2min (already unique)
            const reach2min = reach2MinStats?.total_unique_users || 0;

            // Get complete VSL (already unique)
            const completeVsl = vslCompleteStats?.total_unique_users || 0;

            // Get total button clicks
            const buttonClicks = eventCounts.reduce((sum, event) => 
              event.event_type === 'button_click' ? sum + event.count : sum, 0
            );

            // Calculate percentages relative to pageviews
            const calculatePercentage = (value: number) => 
              totalUniquePageviews > 0 ? (value / totalUniquePageviews * 100).toFixed(1) : '0';

            const steps = [
              { label: 'Visualizações Únicas', value: totalUniquePageviews, percentage: '100', width: 100 },
              { label: 'Plays do VSL', value: uniqueVslPlays, percentage: calculatePercentage(uniqueVslPlays), width: 85 },
              { label: 'Alcançaram 2min', value: reach2min, percentage: calculatePercentage(reach2min), width: 70 },
              { label: 'Completaram VSL', value: completeVsl, percentage: calculatePercentage(completeVsl), width: 55 },
              { label: 'Cliques no Botão', value: buttonClicks, percentage: calculatePercentage(buttonClicks), width: 40 }
            ];

            return (
              <div className="flex flex-col items-center space-y-3 max-w-4xl mx-auto">
                {steps.map((step, index) => (
                  <div key={step.label} className="relative w-full flex justify-center">
                    <div 
                      className="bg-black/30 border border-[#a3ff00]/20 rounded-lg p-4 relative z-10"
                      style={{
                        width: `${step.width}%`,
                        minWidth: '200px',
                        transition: 'all 0.5s ease-in-out'
                      }}
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <h3 className="text-[#a3ff00] font-medium">{step.label}</h3>
                          <p className="text-xl font-bold text-[#f5f5f0]">{step.value}</p>
                        </div>
                        <div className="text-[#f5f5f0]/70">
                          {step.percentage}%
                        </div>
                      </div>
                    </div>
                    {index < steps.length - 1 && (
                      <div 
                        className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-0.5 h-3 bg-[#a3ff00]/20"
                        style={{ zIndex: 5 }}
                      />
                    )}
                  </div>
                ))}
              </div>
            );
          })()}
        </div>

        {/* Event Type Statistics */}
        <div className="bg-black/50 border border-[#a3ff00]/20 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-[#f5f5f0] mb-4">Eventos por Tipo</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Regular events except button_click */}
            {eventCounts.reduce((acc, event) => {
              if (event.event_type !== 'button_click') {
                const existing = acc.find(e => e.event_type === event.event_type);
                if (existing) {
                  existing.count += event.count;
                } else {
                  acc.push({ ...event });
                }
              }
              return acc;
            }, [] as EventCount[]).map((event) => (
              <div
                key={event.event_type}
                className="bg-black/30 border border-[#a3ff00]/20 rounded-lg p-4"
              >
                <h3 className="text-[#a3ff00] font-medium mb-2">
                  {getEventTypeDisplay(event.event_type)}
                </h3>
                <p className="text-2xl font-bold text-[#f5f5f0]">
                  {event.count}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Button Clicks by Location */}
        <div className="bg-black/50 border border-[#a3ff00]/20 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-[#f5f5f0] mb-4">Cliques por Localização</h2>
          
          <div className="space-y-4">
            {/* Pie Chart */}
            <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Seção Principal', value: eventCounts.find(e => e.event_type === 'button_click' && e.button_location === 'hero_section')?.count || 0 },
                      { name: 'Abaixo do Vídeo IA', value: eventCounts.find(e => e.event_type === 'button_click' && e.button_location === 'below_ai_video')?.count || 0 },
                      { name: 'Seção CRM', value: eventCounts.find(e => e.event_type === 'button_click' && e.button_location === 'crm_section')?.count || 0 },
                      { name: 'Seção FAQ', value: eventCounts.find(e => e.event_type === 'button_click' && e.button_location === 'faq_section')?.count || 0 }
                    ]}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={140}
                    label={({ name, value }) => `${name}: ${value}`}
                  >
                    <Cell fill="#a3ff00" />
                    <Cell fill="#ff00a3" />
                    <Cell fill="#00a3ff" />
                    <Cell fill="#ffa300" />
                  </Pie>
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: '#000',
                      border: '1px solid rgba(163, 255, 0, 0.2)',
                      borderRadius: '8px',
                      color: '#f5f5f0'
                    }}
                  />
                  <Legend 
                    formatter={(value) => <span style={{ color: '#f5f5f0' }}>{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {['hero_section', 'below_ai_video', 'crm_section', 'faq_section'].map(location => {
                const clicks = eventCounts.filter(e => 
                  e.event_type === 'button_click' && 
                  e.button_location === location
                );
                const totalClicks = clicks.reduce((sum, click) => sum + click.count, 0);

                return (
                  <div 
                    key={location}
                    className="bg-black/30 border border-[#a3ff00]/20 rounded-lg p-4"
                    style={{
                      borderLeftColor: 
                        location === 'hero_section' ? '#a3ff00' :
                        location === 'below_ai_video' ? '#ff00a3' :
                        location === 'crm_section' ? '#00a3ff' : '#ffa300',
                      borderLeftWidth: 4
                    }}
                  >
                    <h3 className="text-[#a3ff00] font-medium mb-2">
                      {getLocationDisplay(location)}
                    </h3>
                    <p className="text-2xl font-bold text-[#f5f5f0]">
                      {totalClicks}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Rates Section */}
        <div className="bg-black/50 border border-[#a3ff00]/20 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-[#f5f5f0] mb-4">Taxas de Conversão</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(() => {
              const totalPageviews = eventCounts.reduce((sum, event) => 
                event.event_type === 'pageview' ? sum + event.count : sum, 0
              );
              
              const totalVslPlays = eventCounts.reduce((sum, event) => 
                event.event_type === 'vsl_play' ? sum + event.count : sum, 0
              );
              
              const totalButtonClicks = eventCounts.reduce((sum, event) => 
                event.event_type === 'button_click' ? sum + event.count : sum, 0
              );

              const totalReach2Min = reach2MinStats?.total_unique_users || 0;

              const playRate = totalPageviews > 0 ? (totalVslPlays / totalPageviews * 100).toFixed(1) : '0';
              const clickRate = totalPageviews > 0 ? (totalButtonClicks / totalPageviews * 100).toFixed(1) : '0';
              const clicksPerReach2Min = totalReach2Min > 0 ? (totalButtonClicks / totalReach2Min * 100).toFixed(1) : '0';

              return (
                <>
                  <div className="bg-black/30 border border-[#a3ff00]/20 rounded-lg p-4">
                    <h3 className="text-[#a3ff00] font-medium mb-2">Taxa de Play</h3>
                    <p className="text-2xl font-bold text-[#f5f5f0]">{playRate}%</p>
                    <p className="text-sm text-[#f5f5f0]/70">VSL plays / Pageviews</p>
                  </div>
                  <div className="bg-black/30 border border-[#a3ff00]/20 rounded-lg p-4">
                    <h3 className="text-[#a3ff00] font-medium mb-2">Taxa de Clique</h3>
                    <p className="text-2xl font-bold text-[#f5f5f0]">{clickRate}%</p>
                    <p className="text-sm text-[#f5f5f0]/70">Button clicks / Pageviews</p>
                  </div>
                  <div className="bg-black/30 border border-[#a3ff00]/20 rounded-lg p-4">
                    <h3 className="text-[#a3ff00] font-medium mb-2">Taxa de Conversão 2min</h3>
                    <p className="text-2xl font-bold text-[#f5f5f0]">{clicksPerReach2Min}%</p>
                    <p className="text-sm text-[#f5f5f0]/70">Button clicks / Usuários 2min</p>
                  </div>
                </>
              );
            })()}
          </div>
        </div>

        {/* Video Engagement Stats */}
        <div className="bg-black/50 border border-[#a3ff00]/20 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-[#f5f5f0] mb-4">Engajamento do Vídeo</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-black/30 border border-[#a3ff00]/20 rounded-lg p-4">
              <h3 className="text-[#a3ff00] font-medium mb-2">Alcançaram 2 Minutos</h3>
              <p className="text-2xl font-bold text-[#f5f5f0]">
                {reach2MinStats?.total_unique_users || 0}
              </p>
              <p className="text-sm text-[#f5f5f0]/70">
                {(reach2MinStats?.percentage_of_plays || 0).toFixed(1)}% dos plays
              </p>
            </div>
            <div className="bg-black/30 border border-[#a3ff00]/20 rounded-lg p-4">
              <h3 className="text-[#a3ff00] font-medium mb-2">Completaram o VSL</h3>
              <p className="text-2xl font-bold text-[#f5f5f0]">
                {vslCompleteStats?.total_unique_users || 0}
              </p>
              <p className="text-sm text-[#f5f5f0]/70">
                {(vslCompleteStats?.percentage_of_plays || 0).toFixed(1)}% dos plays
              </p>
            </div>
          </div>
        </div>

        {/* User Statistics */}
        <div className="bg-black/50 border border-[#a3ff00]/20 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-[#f5f5f0] mb-4">
            Eventos por Usuário ({userCounts.length} usuários únicos)
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-[#f5f5f0]">
              <thead>
                <tr className="border-b border-[#a3ff00]/20">
                  <th className="text-left py-2 px-4">ID do Usuário</th>
                  <th className="text-left py-2 px-4">Total de Eventos</th>
                  <th className="text-left py-2 px-4">Primeiro Acesso</th>
                  <th className="text-left py-2 px-4">Último Acesso</th>
                </tr>
              </thead>
              <tbody>
                {userCounts.map((user) => (
                  <tr key={user.user_id} className="border-b border-[#a3ff00]/10">
                    <td className="py-2 px-4">{user.user_id}</td>
                    <td className="py-2 px-4">{user.count}</td>
                    <td className="py-2 px-4">
                      {format(new Date(user.first_seen), 'dd/MM/yyyy HH:mm', { locale: ptBR })}
                    </td>
                    <td className="py-2 px-4">
                      {format(new Date(user.last_seen), 'dd/MM/yyyy HH:mm', { locale: ptBR })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
} 